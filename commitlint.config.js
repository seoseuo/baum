module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat',     // 새 기능
        'fix',      // 버그 수정
        'docs',     // 문서 변경
        'style',    // 코드 포맷 (동작 변경 없음)
        'refactor', // 리팩토링
        'test',     // 테스트 추가/수정
        'chore',    // 빌드, 설정 등 기타
        'perf',     // 성능 개선
        'ci',       // CI/CD 설정
        'build',    // 빌드 시스템 변경
        'revert',   // 커밋 되돌리기
      ],
    ],
    'subject-empty': [2, 'never'],
    'type-empty': [2, 'never'],
    'type-case': [2, 'always', 'lower-case'],
    'subject-max-length': [2, 'always', 100],
  },
};
