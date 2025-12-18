// 시트 버전 간 컬럼/데이터 비교를 위한 유틸 함수의 자리입니다.
// 지금은 기본 구조만 정의해 두고, 이후 실제 스키마에 맞춰 구현을 확장하면 됩니다.

/**
 * 두 시트 버전의 스키마를 비교해서
 * - 추가된 컬럼
 * - 삭제된 컬럼
 * - 변경된 컬럼(타입 등)
 * 을 반환합니다.
 */
export function diffSheetSchemas(baseSchema = [], targetSchema = []) {
  const baseMap = new Map(baseSchema.map((c) => [c.name, c]));
  const targetMap = new Map(targetSchema.map((c) => [c.name, c]));

  const addedColumns = [];
  const removedColumns = [];
  const changedColumns = [];

  for (const [name, col] of targetMap.entries()) {
    if (!baseMap.has(name)) {
      addedColumns.push(col);
    } else {
      const baseCol = baseMap.get(name);
      if (baseCol.type !== col.type || baseCol.nullable !== col.nullable) {
        changedColumns.push({ before: baseCol, after: col });
      }
    }
  }

  for (const [name, col] of baseMap.entries()) {
    if (!targetMap.has(name)) {
      removedColumns.push(col);
    }
  }

  return {
    addedColumns,
    removedColumns,
    changedColumns,
  };
}


