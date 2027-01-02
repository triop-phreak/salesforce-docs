---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c821a883d50d37058a6e50a34197b97aa932101f0cda0bd3d75c8ffd47d8b0d
title: 데이터 정책 정보
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/ipa_vconn_about_data_policy.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/ipa_vconn_about_data_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b2a54cab315434123707d988a92e7e16e1b763197e55ab0381d307a4f290c91
description: Quick help on data policies that apply row-level security in a virtual connection.
products:
  - Tableau Data Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 정책 정보

연결에 있는 하나 이상의 테이블에 행 수준 보안을 적용하려는 경우 데이터 정책을 사용합니다. 데이터 정책은 라이브 연결과 추출 연결에 모두 적용됩니다.

데이터 정책에는 세 가지 주요 구성 요소가 있습니다.

![데이터 정책의 세 가지 구성 요소에 대한 예](/tableau/current/ko-kr/server-linux/ko-kr/Img/ipa_vconns_policy_components.png)

1. 정책이 적용되는 테이블이며 정책 테이블이라고 합니다. 이러한 테이블은 필터링되는 테이블입니다.
2. 테이블 간의 관계(예: 자격 테이블과 팩트 테이블 간의 관계) 및 테이블 열과 정책 열 간의 관계를 정의하는 매핑된 열입니다. 정책 열은 데이터 필터링에 사용되는 열입니다.
3. 정책 조건이며, 이는 쿼리 시간에 모든 행에 대해 계산되는 표현식입니다. TRUE인 경우 쿼리에 행이 표시됩니다.

시작하려면 ![새 정책 만들기 단추를 클릭합니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/ipa_Create_New_Policy_btn.png) 아이콘을 클릭합니다.

[전체 항목 읽기](https://help.tableau.com/current/server-linux/ko-kr/dm_vconn_create_rlspolicy.htm)

## 관련 작업

[가상 연결 에디터 정보](https://help.tableau.com/current/server-linux/ko-kr/ipa_vconn_about_editor.htm)

[연결에 테이블 추가](https://help.tableau.com/current/server-linux/ko-kr/ipa_vconn_add_tables.htm)

[데이터 정책 만들기 및 테스트](https://help.tableau.com/current/server-linux/ko-kr/ipa_vconn_create_data_policy.htm)

필요한 것을 찾을 수 없으십니까?

[모든 Tableau 도움말](https://www.tableau.com/ko-kr/support/help)을 보려면 온라인으로 이동하십시오.