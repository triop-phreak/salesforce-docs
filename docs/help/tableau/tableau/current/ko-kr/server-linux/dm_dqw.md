---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 069f7d7114549648277ff6a0840bde77d3299eeaa9a1dd28af99d7550f53308f
title: 데이터 품질 경고 설정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/dm_dqw.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/dm_dqw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f4b299b85dde4371a333f3f017f1fc40908d45b12c1778baa67237e4bca8028
description: Set data quality warnings on data assets so users know about issues with the data.
products:
  - Tableau Data Management
  - Tableau Server
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 품질 경고 설정

데이터 품질 경고는 Tableau Server 및 Tableau Cloud에 대한 Data Management 제공의 일부로 제공되는 Tableau Catalog의 기능입니다.Tableau Catalog에 대한 자세한 내용은 [Tableau Server](https://help.tableau.com/current/server/ko-kr/dm_catalog_overview.htm) 또는 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/dm_catalog_overview.htm) 도움말에서 "Tableau Catalog 정보"를 참조하십시오.

환경에서 Tableau Catalog를 사용하는 경우 데이터 자산에 대한 데이터 품질 경고를 설정하여 해당 데이터의 사용자에게 문제를 알릴 수 있습니다.예를 들어 데이터 원본이 사용 중단되었거나 추출 데이터 원본에 대한 새로 고침이 실패했음을 사용자에게 알릴 수 있습니다.

데이터 원본, 데이터베이스, 테이블, 흐름, 가상 연결, 가상 연결 테이블 및 열에 대한 데이터 품질 경고를 설정할 수 있습니다.

데이터 원본, 데이터베이스, 테이블 및 흐름에 대한 데이터 품질 경고는 Tableau Cloud 및 Tableau Server의 버전 2019.3에서 도입되었습니다.가상 연결 및 가상 연결 테이블에 대한 데이터 품질 경고는 Tableau Cloud 2022년 3월 및 Tableau Server 2022.1에 추가되었고 열의 경우 Tableau Cloud 2022년 10월 및 Tableau Server 2022.3에 추가되었습니다.

## 데이터 품질 경고 정보

데이터 품질 경고에는 사용자가 설정하는 품질 경고와, 추출 새로 고침 또는 흐름 실행이 실패할 때 Tableau가 설정하는 품질 경고(모니터링 품질 경고라고도 함)라는 두 가지 종류가 있습니다.

- **사용자가 설정한 품질 경고**: 사용자가 설정한 품질 경고는 사용자 본인 또는 다른 사용자가 제거할 때까지 사용자에게 표시됩니다.
- **모니터링 품질 경고**: 추출 또는 흐름 자산에 대해 모니터링 품질 경고를 사용하도록 설정하면 추출 새로 고침 또는 흐름 실행이 실패할 때 Tableau가 자동으로 자산에 품질 경고를 추가합니다.나중에 추출 새로 고침 또는 흐름 실행이 성공하면 Tableau가 자동으로 품질 경고를 제거합니다.

Tableau Cloud 2023년 10월 및 Tableau Server 2023.3부터 자산 수준에서 모니터링 경고를 설정하는 것 외에도 전체 사이트에 대해 추출 새로 고침 및 흐름 실행 모니터링을 한 번에 설정하거나 해제할 수도 있습니다.사이트 전체 모니터링에 대한 자세한 내용은 [추출 새로 고침 및 흐름 실행 실패를 확인하는 사이트 전체 모니터링](#sitewide_monitoring_dqw)을 참조하십시오.

**참고:** REST API를 사용하여 두 종류의 데이터 품질 경고를 모두 사용하도록 설정하고 수정할 수 있습니다.자세한 내용은 Tableau REST API 도움말에서 레이블 및 데이터 품질 경고 [메타데이터 메서드](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_metadata.htm)를 참조하십시오.

## 데이터 품질 경고가 표시되는 위치

Tableau Cloud 및 Tableau Server에서 데이터 원본, 흐름, 데이터베이스, 테이블, 열, 가상 연결 또는 가상 연결 테이블에 대한 경고를 설정하면 자산 및 해당하는 다운스트림 자산의 사용자에게 경고가 표시됩니다.예를 들어 테이블에 설정된 경고는 해당 테이블에 종속된 대시보드를 보는 사용자에게 표시됩니다.사용자는 대시보드의 데이터 세부 정보 탭에 경고 아이콘을 보고 패널을 열어 자세한 정보를 확인할 수 있습니다.

![데이터 세부 정보 패널의 데이터 품질 경고](/tableau/current/ko-kr/server-linux/ko-kr/Img/dm_dqw_server_wkbk.png)

목록 뷰에서 일부 콘텐츠 유형을 탐색할 때 데이터 품질 경고가 표시됩니다.

![목록 뷰의 데이터 품질 경고 열](/tableau/current/ko-kr/server-linux/ko-kr/Img/dm_dqw_list_view.png)

데이터 품질 경고는 자산 페이지 상단에도 표시됩니다.

![자산 페이지의 데이터 품질 경고](/tableau/current/ko-kr/server-linux/ko-kr/Img/dm_label_dqw_masthead.png)

Tableau Desktop의 데이터 패널에서 다음의 경우 데이터 원본 옆에 아이콘이 표시됩니다.

- 통합 문서에 사용된 데이터 원본에 경고가 있는 경우 또는
- 통합 문서에 사용된 데이터 원본의 업스트림에 경고가 있는 경우

참고: Tableau Desktop에서는 열 및 가상 연결에 대한 데이터 품질 경고가 표시되지 않습니다.

경고의 세부 정보를 보려면 경고 아이콘을 선택하십시오.

![데이터 패널의 데이터 품질 경고](/tableau/current/ko-kr/server-linux/ko-kr/Img/dm_dqw_label_in_data_pane.png)

Tableau Cloud 웹 작성의 데이터 연결 또는 필드에서 Catalog 세부 정보를 선택하여 데이터 패널(데이터 연결 또는 필드)의 개체에 대한 모든 레이블 속성을 볼 수 있습니다.

### 표시 유형

데이터 품질 경고는 높은 표시 유형으로 분류될 수 있습니다.높은 표시 유형 품질 경고는 더 긴급하게 표시되고 더 많은 위치에 나타납니다.예를 들어, 데이터 원본에 대한 높은 표시 유형 경고는 해당 데이터 원본에 종속된 뷰를 열 때 알림을 생성합니다.

![데이터 품질 경고 정보 알림이 포함된 게시된 뷰](/tableau/current/ko-kr/server-linux/ko-kr/Img/dm_dqw_hv_alert.png)

높은 표시 유형 품질 경고에 대한 아이콘과 배지는 노란색 또는 주황색인 반면, 표준 표시 유형 품질 경고는 파란색입니다.

자산에 품질 경고가 두 개 이상 적용되는 경우(자산에 품질 경고가 두 개 이상 있거나 업스트림 경고를 상속하고 있기 때문에) 배지에는 숫자가 포함되며, 색상은 명확한 표시 유형 레이블에 따라 결정됩니다.예를 들어, 자산에 두 가지 품질 경고가 적용되는 경우, 하나는 표준 표시 유형이고 다른 하나는 높은 표시 유형인 경우 배지는 노란색 또는 주황색으로 표시됩니다.

![](/tableau/current/ko-kr/server-linux/ko-kr/Img/dm_label_dqw_badge_2_labels.png)

## 데이터 품질 경고 구독

관리자는 이메일 구독에서 데이터 품질 경고를 설정할 수 있습니다.이 기능이 설정되어 있는 경우 사용자가 받는 이메일에는 다음 링크와 함께 해당 뷰에 대한 가시성이 높은 데이터 품질 경고가 포함됩니다.

- 데이터 세부 정보 패널이 열린 상태의 관련 뷰 또는 통합 문서에 대한 링크
- 데이터 원본, 테이블 또는 데이터베이스와 같은 관련 업스트림 자산에 대한 링크

관리자는 Tableau Server 또는 Tableau Cloud 사이트 설정 페이지에서 뷰 및 통합 문서 구독의 높은 표시 유형 데이터 레이블 옵션(이전의 데이터 품질 경고 구독 옵션)을 선택하여 이메일 구독의 데이터 품질 경고를 설정할 수 있습니다.자세한 내용은 사이트 설정 참조에서 [뷰 및 통합 문서 구독의 높은 표시 유형 데이터 레이블](https://help.tableau.com/current/server-linux/ko-kr/sites_add.htm#data-quality-warnings-in-subscriptions)을 참조하십시오.

## 품질 경고를 설정하는 방법

자산에 대해 여러 데이터 품질 경고를 설정할 수 있습니다.Tableau Cloud 2023년 6월 및 Tableau Server 2023.3부터 관리자는 [데이터 레이블을 사용자 지정](https://help.tableau.com/current/server-linux/ko-kr/dm_labels_manage.htm)하여 사용 가능한 데이터 품질 경고 목록에 추가할 수 있습니다.

Tableau Cloud 2023년 6월 및 Tableau Server 2023.3부터 '민감한 데이터'는 더 이상 데이터 품질 경고가 아니라 민감도 레이블에 속합니다.자세한 내용은 [민감도 레이블](https://help.tableau.com/current/server-linux/ko-kr/dm_labels_sensitivity.htm)을 참조하십시오.Tableau Server 2023.1 이하에서 "민감한 데이터"는 데이터 품질 경고로 유지됩니다.

다음 데이터 품질 경고가 기본 제공됩니다.

- 경고
- 사용 중단
- 오래된 데이터
- 유지 관리 중

자산에 데이터 품질 경고를 연결하려면 다음을 수행합니다.

참고: Tableau Cloud 2024년 2월 및 Tableau Server 2024.2부터 각 레이블 유형에 대한 별도의 대화 상자 대신 통합된 데이터 레이블 대화 상자를 사용하여 품질 경고를 추가 및 제거합니다.데이터 레이블 대화 상자에 대한 자세한 내용은 [데이터 레이블 대화 상자](https://help.tableau.com/current/server-linux/ko-kr/dm_labels.htm#data-labels-dialog)를 참조하십시오.

1. 자산을 검색하거나 탐색합니다.탐색하는 단계는 품질 경고를 추가하려는 자산 유형에 따라 다릅니다.

- 데이터 원본 또는 가상 연결 - 탐색 페이지에서 모든 데이터 원본 또는 모든 가상 연결을 선택합니다.
- 가상 연결 테이블 - 탐색 페이지에서 모든 가상 연결을 선택하고 인증하려는 가상 연결 테이블이 포함된 가상 연결을 선택합니다.그런 다음 가상 연결 테이블을 선택합니다.
- 데이터베이스 또는 테이블 - 탐색 페이지에서 데이터베이스나 테이블로 이동합니다.또는 외부 자산 페이지에서 데이터베이스 및 파일 또는 테이블 및 개체를 선택합니다.
- 열 - 탐색 페이지에서 테이블로 이동합니다.또는 외부 자산 페이지에서 테이블 및 개체를 선택하고 테이블로 이동합니다.그런 다음 목록에서 열을 찾습니다.

3. 동작 메뉴(...)를 자산 옆에서 선택하고 데이터 레이블 > 데이터 품질 경고를 선택합니다.(Tableau Server 2022.3 이하의 열인 경우 대신 열을 선택한 다음 동작 드롭다운을 클릭하고 품질 경고를 선택합니다.)  
    ![커서로 '데이터 품질 경고...'를 선택한 데이터 레이블 드롭다운 메뉴](/tableau/current/ko-kr/server-linux/ko-kr/Img/dm_dqw_quality_warning_menu.png)
4. 자산에 연결하려는 품질 경고 옆의 확인란을 선택합니다.필요한 경우 품질 경고의 이름을 알고 있으면 대화 상자 상단에서 해당 경고를 검색한 다음 그 옆에 있는 확인란을 선택하면 됩니다.(Tableau Server 2023.3 이하에서는 각 자산에 하나의 품질 경고만 연결할 수 있습니다.경고 표시 스위치 또는 경고 사용 확인란을 사용하여 해당 자산에 대한 품질 경고를 켠 다음 드롭다운 목록에서 원하는 경고를 선택합니다.)
5. 표시 유형 수준을 설정합니다.
6. 필요한 경우 사용자에게 표시할 메시지를 입력합니다.(Tableau Server 2023.3 이하에서는 메시지가 필수 항목입니다.) 굵게, 밑줄, 기울임꼴 등 메시지의 텍스트에 서식을 지정할 수 있으며 링크나 이미지를 포함할 수 있습니다.텍스트 서식 팁을 보려면 저장 단추 위에 있는 정보 (i) 아이콘을 클릭합니다.  
    ![품질 경고 탭이 선택된 데이터 레이블 대화 상자](/tableau/current/ko-kr/server-linux/ko-kr/Img/dm_label_data_labels_dialog_dqw.png)
7. 저장을 선택합니다.

## 데이터 품질 경고 제거

경고가 더 이상 적용되지 않는 경우 경고가 포함된 데이터 자산으로 이동하여 제거할 수 있습니다.

참고: Tableau Cloud 2024년 2월 및 Tableau Server 2024.2부터 각 레이블 유형에 대한 별도의 대화 상자 대신 통합된 데이터 레이블 대화 상자를 사용하여 품질 경고를 추가 및 제거합니다.데이터 레이블 대화 상자에 대한 자세한 내용은 [데이터 레이블 대화 상자](https://help.tableau.com/current/server-linux/ko-kr/dm_labels.htm#data-labels-dialog)를 참조하십시오.

1. 동작 메뉴(...)를 자산 옆에서 선택하고 품질 경고를 선택합니다.(Tableau Server 2022.3 이하의 열인 경우 대신 열을 선택한 다음 동작 드롭다운을 클릭하고 품질 경고를 선택합니다.)
2. 자산에서 제거하려는 품질 경고 옆의 확인란을 선택 취소합니다.(Tableau Server 2023.3 이하에서는 경고 표시 스위치 또는 경고 사용 확인란을 사용하여 해당 자산에 대한 품질 경고를 해제할 수 있습니다.)
3. 경고를 해제합니다.
4. 저장을 선택합니다.

## 모니터링 품질 경고를 설정하는 방법

추출 데이터 원본 새로 고침 실패 및 흐름 실행 실패의 두 가지 이벤트를 모니터링하도록 Tableau를 설정할 수 있습니다.이벤트가 발생하면 Tableau는 수동 품질 경고가 나타나는 동일한 위치에 나타나는 품질 경고를 생성합니다.

추출 또는 흐름에 대해 명시적으로 모니터링을 설정할 수 있습니다. 또는 Tableau Cloud 2023년 10월 및 Tableau Server 2023.3부터 모든 추출 새로 고침 및 흐름 실행 실패에 대해 사이트 전체 모니터링을 사용하도록 설정할 수 있습니다.사이트 전체 모니터링에 관한 자세한 내용은 [추출 새로 고침 및 흐름 실행 실패를 확인하는 사이트 전체 모니터링](#sitewide_monitoring_dqw)을 참조하십시오.

추출 새로 고침 또는 흐름 실행 실패를 명시적으로 모니터링하려면 다음을 수행합니다.

1. 동작 메뉴(...)를, 경고를 만들려는 추출 데이터 원본 또는 흐름 옆에서 선택한 다음 적절한 옵션을 선택합니다.

- Tableau Cloud 및 Tableau Server 2023.3 이상에서:

- 데이터 레이블 > 추출 새로 고침 모니터링
- 데이터 레이블 > 흐름 실행 모니터링

- Tableau Server 2023.1 이하:

- 품질 경고 > 추출 새로 고침 모니터링
- 품질 경고 > 흐름 실행 모니터링

3. 경고를 사용하도록 설정합니다.
4. 표시 유형 수준을 설정합니다.(이전 버전의 대화 상자에는 높은 표시 유형에 대한 확인란이 있습니다.)
5. 필요한 경우, 추출 새로 고침 또는 흐름 실행이 실패할 경우 경고 세부 정보에서 사용자에게 표시할 메시지를 입력합니다.굵게, 밑줄, 기울임꼴 등 메시지의 텍스트에 서식을 지정할 수 있으며 링크나 이미지를 포함할 수 있습니다.텍스트 서식 팁을 보려면 저장 단추 위에 있는 정보 (i) 아이콘을 클릭합니다.
6. 저장을 클릭합니다.

![흐름 실행 모니터링 창에 '이 흐름 실행이 실패했습니다.Ashley Garcia에게 문의하십시오.'라는 샘플 메시지가 표시됨](/tableau/current/ko-kr/server-linux/ko-kr/Img/dm_dqw_flow_run_dialog.png)

## 모니터링 품질 경고를 해제하는 방법

추출 새로 고침 또는 흐름 실행 실패에 대한 모니터링을 해제하려면 다음을 수행합니다.

1. 동작 메뉴(...)를, 경고를 만들려는 추출 데이터 원본 또는 흐름 옆에서 선택한 다음 적절한 옵션을 선택합니다.
    - Tableau Cloud 및 Tableau Server 2023.3 이상에서:
        - 데이터 레이블 > 추출 새로 고침 모니터링
        - 데이터 레이블 > 흐름 실행 모니터링
    - Tableau Server 2023.1 이하:
        - 품질 경고 > 추출 새로 고침 모니터링
        - 품질 경고 > 흐름 실행 모니터링
2. 경고를 해제합니다.
3. 저장을 클릭합니다.

## 추출 새로 고침 및 흐름 실행 실패를 확인하는 사이트 전체 모니터링

Tableau Cloud 2023년 10월 및 Tableau Server 2023.3부터 관리자는 사이트 전체 모니터링을 설정해서 추출 새로 고침 실패 및 흐름 실행 실패에 대한 데이터 품질 경고를 추가하거나 제거할 수 있습니다.추출 새로 고침 및 흐름 실행 모니터링 섹션 아래의 설정 페이지를 통해 이 기능을 제어할 수 있습니다.

![추출 새로 고침 및 흐름 실행 모니터링 설정](/tableau/current/ko-kr/server-linux/ko-kr/Img/monitoring_dqw_setting.png)

이러한 설정은 모든 새 사이트에 대해 기본적으로 설정되어 있습니다.변경 이전에 존재했던 사이트는 설정이 해제되지만 관리자가 사용하도록 설정할 수 있습니다.

**참고**: Tableau Cloud 2026년 10월 릴리스부터 데이터 품질 경고 알림이 Tableau Bridge를 사용하는 추출 새로 고침에도 적용됩니다.

### 사이트 전체 모니터링과 명시적 모니터링의 상호 작용

자산에 대한 명시적 모니터링과 모든 자산에 대한 사이트 전체 모니터링의 상호 작용은 다음과 같습니다.

- 자산에 대해 모니터링이 명시적으로 설정된 경우 _그리고_ 사이트 전체 모니터링이 설정되어 있으면 자산의 명시적 설정이 사이트 전체 설정보다 우선합니다.설정에는 표시 유형 수준 및 메시지와 같은 속성이 포함됩니다.
- 사이트 전체 모니터링을 해제하는 경우:
    - 모니터링이 명시적으로 _설정된_ 자산은 변경되지 않습니다.
    - 모니터링이 명시적으로 _설정되지 않은_ 자산은 추출 새로 고침 또는 흐름 실행 실패에 대한 모니터링을 중지하고 해당 자산의 추출 새로 고침 또는 흐름 실행 실패로 인해 이전에 발생한 경고가 제거됩니다.
    - Catalog가 더 이상 경고 레이블이 없을 수 있는 자산을 다시 수집하므로 Catalog 수집 성능이 일시적으로 저하될 수 있습니다.

사이트 전체 모니터링은 Tableau Cloud 2023년 10월 및 Tableau Server 2023.3에서 릴리스되었습니다.이전 버전에서는 명시적 모니터링과 사이트 전체 모니터링의 상호 작용이 없습니다.

## 품질 경고를 설정할 수 있는 사용자

데이터 품질 경고를 설정하려면 다음 조건이 충족되어야 합니다.

- 서버 또는 사이트 관리자이어야 합니다. 또는
- 자산에 대한 덮어쓰기 기능이 있어야 합니다.

## 데이터 품질 경고 사용자 지정

Tableau Cloud 2023년 6월 및 Tableau Server 2023.3부터 관리자는 데이터 레이블 페이지의 레이블 관리자 또는 REST API를 사용하여 데이터 품질 경고 대화 상자에서 사용자에게 표시되는 데이터 품질 경고를 변경하거나 새로운 경고를 만들 수 있습니다.더 자세한 내용은 [데이터 레이블 관리](https://help.tableau.com/current/server-linux/ko-kr/dm_labels_manage.htm)를 참조하십시오.