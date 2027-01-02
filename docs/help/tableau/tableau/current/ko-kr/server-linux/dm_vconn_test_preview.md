---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 44159d400dfaef687896c68903e5c8609f98d5b6d1a4c64943161ec5837baa4f
title: 사용자로 미리 보기를 통해 행 수준 보안 테스트
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/dm_vconn_test_preview.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/dm_vconn_test_preview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ef0c043fa0f27b830b8a35007ac9e82f1db537aec5441f2465befbfa46c5b139
description: Test a virtual connection data policy using Preview as user to verify row-level security.
products:
  - Tableau Data Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사용자로 미리 보기를 통해 행 수준 보안 테스트

사용자로 미리 보기를 사용하여 데이터 정책을 테스트합니다. 사용자에게 표시되는 데이터를 보고 행 수준 보안이 예상대로 작동하는지 확인할 수 있습니다. 이 작업은 데이터 정책으로 인해 테이블의 행을 볼 수 없는 경우(예를 들어 영업 직원만 행을 볼 수 있는데 영업 직원이 아닌 경우) 유용합니다.

데이터 정책이 적용된 경우 데이터를 미리 보려면:

1. 테이블을 선택합니다.
2. 테이블 세부 정보 섹션에서 정책이 적용된 상태 확인란을 선택합니다.
3. 사용자로 미리 보기를 클릭하고 그룹(선택 사항)과 사용자를 선택합니다.
4. 정책에 따라 해당 사용자에 대한 올바른 데이터가 테이블 세부 정보에 표시되는지 확인합니다.
5. 필요한 경우 다른 사용자에 대해 반복합니다.

> [!TIP]
> 
> **팁:** 테이블 세부 정보에서 ![데이터 정책의 열에 있는 값의 범위를 보여주는 패널 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/ipa_Panes_show_16px_medium.png) 아이콘을 클릭하면 열의 값 범위가 표시됩니다. 여기에는 데이터 정책에 의해 표시되는 값과 필터링된 값이 포함됩니다. 적절한 열을 1~2개 선택하여 정책에 의해 데이터가 올바르게 필터링되는지 확인할 수 있습니다.

## 이 작업을 수행할 수 있는 사용자

가상 연결을 테스트하려면 다음 조건을 충족해야 합니다.

- 가상 연결이 연결하는 데이터베이스에 대한 자격 증명이 있어야 함
- 서버 또는 사이트 관리자이거나 Creator여야 함

## 다음 단계

데이터 정책을 테스트한 후 가상 연결을 다른 사용자와 공유할 준비가 되면 [가상 연결 게시 및 사용 권한 설정](https://help.tableau.com/current/server-linux/ko-kr/dm_vconn_publish_save.htm)을 참조하십시오.