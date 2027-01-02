---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 216d093bd0832fc065fe4ac6adbb34c96b492d10ac20d97c00d72e881ed3c742
title: 서버 라이선스 보기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/view_licenses.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/view_licenses.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd57985e0f7bb18fb0c7f599884805cedc3e46fb51bd6b7cb40f4bfdfed8555a
description: View Tableau Server licenses and product key information.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 서버 라이선스 보기

서버 관리자는 Tableau Server에 대한 라이선스와 제품 키 정보를 볼 수 있습니다.

## Tableau Server 웹 UI에서 라이선스 보기

Tableau Server에서 라이선스 페이지로 이동하는 방법은 사이트가 하나인지, 아니면 여러 개인지에 따라 달라집니다.

- 서버에 사이트가 하나인 경우 설정 및 라이선스를 클릭합니다.
- 다중 사이트 서버에서는 사이트 메뉴의 모든 사이트 관리, 설정 및 라이선스를 클릭합니다.
    
    **참고:** 모든 사이트 관리 옵션은 서버 관리자로 로그인할 때만 표시됩니다.

이 페이지에는 사용자 기반(한시적) 또는 코어 기반 라이선스를 포함하여 서버에서 활성화된 모든 라이선스에 대한 정보가 표시됩니다.

1. 브라우저에서 TSM을 엽니다.
    
    http://<tsm-computer-name>:8850
2. **구성**을 클릭한 다음 라이선스를 클릭합니다.
    
    테이블에 제품 키, 만료 날짜 및 유지 관리 만료일이 표시됩니다.
    
    **참고**: TSM 웹 UI에는 제한된 라이선스 정보가 표시됩니다. 각 사용자 기반 라이선스 유형(Creator, Explorer 및 Viewer(뷰어))의 개수 등 추가 라이선스 정보를 보려면 TSM CLI 또는 Tableau Server 웹 UI를 사용하십시오.

1. 초기 노드(TSM이 설치된 노드)에서 관리자로 명령 프롬프트를 엽니다.
2. 다음 명령을 실행합니다.
    
    `tsm licenses list`

이 명령은 Tableau Server 배포에서 활성화된 라이선스를 나열합니다.

예를 들어 Creator 라이선스 다섯 개, Explorer 라이선스 다섯 개, Viewer(뷰어) 라이선스 100개와 Data Management가 있는 서버의 명령 출력은 다음과 유사합니다.

![Tableau 라이선스 4개 목록과 만료 날짜에 대한 세부 정보입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/license_list.png)

다음 필드가 반환됩니다.

- **KEY**: 라이선스를 식별하는 전역적으로 고유한 16자의 문자열입니다.
- **TYPE**: 라이선스 유형을 설명합니다.
    - 기간: 한시적 라이선스는 구독 일정에 매핑되며 갱신해야 합니다. 만료 날짜는 LIC EXP 필드 아래에 나열됩니다.
    - 영구: 영구 라이선스는 한 번 구매하면 갱신할 필요가 없지만 MAINT EXP 또는 유지 관리 만료 날짜를 업데이트하기 위해 새로 고쳐야 합니다.
    - 코어: 코어 라이선스는 컴퓨터에서 특정 Tableau Server 서비스를 실행하는 코어 수에 매핑되는 라이선스입니다. 코어 라이선스를 사용하면 게스트 사용자가 서버에 있거나 다른 웹 서버에 내장된 뷰에 액세스할 수 있습니다. 또한 코어 라이선스에서는 Explorer 및 Viewer(뷰어) 사용자를 제한 없이 사용할 수 있습니다.
- **CREATOR**: Tableau Server 배포에 발급된 Creator 라이선스의 수입니다.
- **EXPLORER**: Tableau Server 배포에 발급된 Explorer 라이선스의 수입니다.
- **VIEWER**: Tableau Server 배포에 발급된 Viewer(뷰어) 라이선스의 수입니다.
- **DATA MANAGEMENT**:Tableau Server 라이선스에 Data Management가 포함됩니다(`True`/`False`). [Data Management 정보](https://help.tableau.com/current/server-linux/ko-kr/dm_overview.htm)를 참조하십시오.
- **GUEST ACCESS**: Tableau Server에는 게스트 사용자에 대한 라이선스가 부여됩니다. 자세한 내용은 [게스트 사용자](https://help.tableau.com/current/server-linux/ko-kr/users_guest.htm)를 참조하십시오. 게스트 사용자를 활용하는 기능에는 코어 라이선스가 필요합니다. TYPE 필드를 참조하십시오.
- **LIC EXP**: 라이선스가 만료되고 Tableau Server가 작동을 멈추는 날짜입니다. 한시적 라이선스는 만료됩니다. TYPE 필드를 참조하십시오. 라이선스를 새로 고치려면 Tableau [고객 포털](https://customer.tableausoftware.com/ko-kr)을 방문하십시오.
- **MAINT EXP**: 레거시 영구 라이선스(TYPE = 영구)에만 적용됩니다. 한시적 라이선스인 경우 이 필드에 `N/A`가 출력됩니다. MAINT EXP에는 Tableau Server 배포의 유지 관리 계약이 만료되는 날짜가 표시됩니다. 라이선스 유지 관리 키를 업데이트하려면 [제품 키의 만료 날짜 및 특성 새로 고침](https://help.tableau.com/current/server-linux/ko-kr/license_refresh.htm)을 참조하십시오. 유지 관리 구매 기록을 보고 유지 관리를 추가로 구매하려면 Tableau [고객 포털](https://customer.tableausoftware.com/ko-kr)을 방문하십시오.
- **UPDATABLE**: 라이선스가 업데이트 가능한 구독 라이선스인지 여부를 지정합니다(`True`/`False`).
- **LBLM**: Tableau Server 배포에서 LBLM(로그인 기반 라이선스 관리)를 사용하도록 설정했는지 여부를 지정합니다(`True`/`False`). 사용하도록 설정한 경우 사용자가 제품 키를 입력할 필요 없이 LBLM을 통해 Tableau Server에 로그인하여 자신의 Tableau Desktop 또는 Prep 인스턴스에 라이선스를 부여할 수 있습니다. LBLM에 대한 자세한 내용은 [로그인 기반 라이선스 관리](https://help.tableau.com/current/server-linux/ko-kr/license_lblm.htm)를 참조하십시오.
- **SERVER MANAGEMENT**: Tableau Server에 Advanced Management(이전의 Server Management Add-on)에 대한 라이선스가 부여됩니다(`True`/`False`). Advanced Management에 대한 자세한 내용은 [Tableau Server의 Tableau Advanced Management 정보](https://help.tableau.com/current/server-linux/ko-kr/itm_intro.htm)를 참조하십시오.

**참고**: Creator, Explorer 및 Viewer(뷰어) 사용자의 라이선스 기간은 사용자 기반 라이선스(한시적 라이선스)의 기간에 따라 설정됩니다. 그러므로 코어 기반 라이선스만 있는 서버에는 무제한의 Explorer 및 Viewer(뷰어) 사용자 및 게스트 액세스가 포함되지만 Creator 사용자는 포함되지 않습니다. 자세히 알아보려면 [코어 기반 라이선스를 사용하는 서버에서 역할 기반 라이선스 사용](https://help.tableau.com/current/server-linux/ko-kr/licensing_migrate_from_core.htm#user-based-with-core)을 참조하십시오.