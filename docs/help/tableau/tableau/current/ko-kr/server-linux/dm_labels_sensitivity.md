---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 819bd55a838ddc9f3fd27a112913982b61540b7c73a529bf8e51f2db1ee8577a
title: 민감도 레이블
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/dm_labels_sensitivity.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/dm_labels_sensitivity.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f1587f3651018a7045648f94a5868bf93f58e89cb8822d3fff0e44ba85d04b93
description: Attach sensitivity labels to data assets to indicate how carefully data should be handled.
products:
  - Tableau Cloud
  - Tableau Data Management
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 민감도 레이블

일부 데이터는 보다 신중하게 처리해야 합니다. 신뢰와 보안을 보장하려면 사용자가 어떤 데이터인지 아는 것이 중요합니다. Tableau Cloud 2023년 6월 및 Tableau Server 2023.3 버전부터 Data Management 라이선스가 있는 경우 Tableau는 새로운 범주의 데이터 레이블인 _민감도 레이블_을 제공합니다. 사용자는 민감도 레이블을 사용하여 뷰를 만들거나 정보를 공유할 때 주의 수준을 나타낼 수 있습니다. 또한 민감도 레이블은 인증, 데이터 품질 경고 등 다른 레이블과 같은 자산에 공존할 수 있습니다. 또한 관리자는 데이터 레이블 페이지 또는 REST API의 레이블 관리자를 사용하여 조직의 요구 사항에 맞는 민감도 레이블을 만들 수 있습니다.

참고: Tableau Cloud 2023년 3월 및 Tableau Server 2023.1 이하 버전에서는 데이터 민감도가 "민감한 데이터" 데이터 품질 경고를 사용하여 표현되었습니다. Tableau Cloud 2023년 6월 및 Tableau Server 2023.3 버전으로 업그레이드하면서 "민감한 데이터" 데이터 품질 경고가 민감도 레이블로 마이그레이션되었습니다.

민감도 레이블은 다른 [데이터 레이블](https://help.tableau.com/current/server-linux/ko-kr/dm_labels.htm#assets)과 동일한 유형의 자산에 연결할 수 있습니다.

## 자산에 민감도 레이블 연결

자산에 민감도 레이블을 연결하려면 다음을 수행합니다.

참고: Tableau Cloud 2024년 2월 및 Tableau Server 2024.2부터 각 레이블 유형에 대한 별도의 대화 상자 대신 통합된 데이터 레이블 대화 상자를 사용하여 민감도 레이블을 추가 및 제거합니다. 데이터 레이블 대화 상자에 대한 자세한 내용은 [데이터 레이블 대화 상자](https://help.tableau.com/current/server-linux/ko-kr/dm_labels.htm#data-labels-dialog)를 참조하십시오.

1. 자산을 검색하거나 탐색합니다. 탐색하는 단계는 민감도 레이블을 추가하려는 자산 유형에 따라 다릅니다.
    - 데이터 원본 또는 가상 연결 - 탐색 페이지에서 모든 데이터 원본 또는 모든 가상 연결을 선택합니다.
    - 가상 연결 테이블 - 탐색 페이지에서 모든 가상 연결을 선택하고 인증하려는 가상 연결 테이블이 포함된 가상 연결을 선택합니다. 그런 다음 가상 연결 테이블을 선택합니다.
    - 데이터베이스 또는 테이블 - 탐색 페이지에서 데이터베이스나 테이블로 이동합니다. 또는 외부 자산 페이지에서 데이터베이스 및 파일 또는 테이블 및 개체를 선택합니다.
    - 열 - 탐색 페이지에서 테이블로 이동합니다. 또는 외부 자산 페이지에서 테이블 및 개체를 선택하고 테이블로 이동합니다. 그런 다음 목록에서 열을 찾습니다.
2. 동작 메뉴(. . .)를 자산 옆에서 선택하고 데이터 레이블 > 민감도 레이블을 선택합니다.
3. 자산에 연결하려는 민감도 레이블 옆의 확인란을 선택합니다. 필요한 경우 민감도 레이블의 이름을 알고 있으면 대화 상자 상단에서 해당 레이블을 검색한 다음 그 옆에 있는 확인란을 선택하면 됩니다. (Tableau Server 2023.3 이하에서는 각 자산에 하나의 민감도 레이블만 연결할 수 있습니다. 레이블 표시 스위치를 사용하여 해당 자산에 대한 민감도 레이블을 설정한 다음 드롭다운 목록에서 원하는 민감도 레이블을 선택합니다).
4. 필요한 경우 사용자에게 표시할 메시지를 입력합니다. 굵게, 밑줄, 기울임꼴 등 메시지의 텍스트에 서식을 지정할 수 있으며 링크나 이미지를 포함할 수 있습니다. 텍스트 서식 팁을 보려면 저장 단추 위에 있는 정보 (i) 아이콘을 마우스오버합니다.
5. 저장을 선택합니다.  
    ![민감도 레이블 대화 상자](/tableau/current/ko-kr/server-linux/ko-kr/Img/dm_label_sensitivity_dialog.png)

## 자산에서 민감도 레이블 제거

자산에서 민감도 레이블을 제거하려면 다음을 수행합니다.

참고: Tableau Cloud 2024년 2월 및 Tableau Server 2024.2부터 각 레이블 유형에 대한 별도의 대화 상자 대신 통합된 데이터 레이블 대화 상자를 사용하여 민감도 레이블을 추가 및 제거합니다. 데이터 레이블 대화 상자에 대한 자세한 내용은 [데이터 레이블 대화 상자](https://help.tableau.com/current/server-linux/ko-kr/dm_labels.htm#data-labels-dialog)를 참조하십시오.

1. 동작 메뉴(. . .)를 자산 옆에서 선택하고 데이터 레이블 > 민감도 레이블을 선택합니다.
2. 자산에서 제거하려는 민감도 레이블 옆의 확인란을 선택 취소합니다. (Tableau Server 2023.3 이하에서는 레이블 표시 스위치를 사용하여 레이블을 해제합니다.)
3. 저장을 선택합니다.

## 민감도 레이블이 표시되는 위치

민감도 레이블은 Tableau Server를 탐색할 때 자산에 나타납니다. 데이터 품질 경고와 마찬가지로 민감도 레이블은 연결된 자산의 다운스트림에 나타납니다. 예를 들어 열의 민감도 레이블은 테이블 페이지의 열 행, 다시 테이블 페이지 상단 및 데이터베이스 페이지에 나타납니다.

![테이블 페이지의 민감도 레이블](/tableau/current/ko-kr/server-linux/ko-kr/Img/dm_label_sensitivity_table_page.png)

![통합 문서 페이지에 있는 필드의 민감도 레이블](/tableau/current/ko-kr/server-linux/ko-kr/Img/dm_label_sensitivity_workbook_lineage_page.png)

웹 작성의 데이터 패널에서 다음의 경우 데이터 원본 옆에 아이콘이 표시됩니다.

- 통합 문서에 사용된 데이터 원본에 민감도 레이블 있는 경우 또는
- 통합 문서에 사용된 데이터 원본의 업스트림에 경고가 있는 경우

세부 정보를 보려면 커서로 아이콘을 마우스오버하십시오. 또는 Tableau Cloud 웹 작성에서 데이터 원본이나 열을 선택한 다음 Catalog 세부 정보를 선택하여 모든 레이블을 볼 수 있습니다.

### 표시 유형

높은 표시 유형 민감도 레이블은 더 긴급하게 표시되고 더 많은 위치에 나타납니다. 예를 들어, 테이블에 높은 표시 유형 민감도 레이블을 지정하면 해당 레이블에 종속된 게시된 뷰를 열 때 알림이 생성됩니다.

![웹 작성의 높은 표시 유형 민감도 레이블 알림](/tableau/current/ko-kr/server-linux/ko-kr/Img/dm_label_sensitivity_hv_alert.png)

높은 표시 유형 민감도 레이블의 아이콘과 배지는 보라색이고, 표준 표시 유형의 민감도 레이블은 회색입니다. 기본적으로 '민감한 데이터'라는 기본 제공 민감도 레이블은 높은 표시 유형입니다.

자산에 민감도 레이블이 두 개 이상 적용되는 경우(자산에 민감도 레이블이 두 개 이상 있거나 업스트림 민감도 레이블을 상속하고 있기 때문에) 배지에는 숫자가 포함되며, 색상은 가장 높은 표시 유형 레이블에 따라 결정됩니다. 예를 들어, 자산에 두 가지 민감도 레이블이 적용되는 경우, 하나는 표준 표시 유형이고 다른 하나는 높은 표시 유형인 경우 배지는 보라색으로 표시됩니다.

![제목란에 두 개의 레이블이 있는 민감도 배지 ](/tableau/current/ko-kr/server-linux/ko-kr/Img/dm_label_sensitivity_badge_2_labels.png)

### 이메일 구독의 민감도 레이블

관리자는 이메일 구독의 민감도 레이블을 설정하여 사용자가 뷰를 구독할 때 받는 이메일에 해당 뷰와 관련된 높은 표시 유형의 민감도 레이블을 포함할 수 있습니다. 높은 표시 유형의 민감도 레이블이 있는 이메일에는 다음이 포함됩니다.

- 관련 뷰 또는 통합 문서에 대한 링크가 포함되고 해당하는 데이터 세부 정보 패널이 열림
- 데이터 원본, 테이블 또는 데이터베이스와 같은 관련 업스트림 자산에 대한 링크

관리자는 Tableau Server 또는 Tableau Cloud 사이트 설정 페이지에서 뷰 및 통합 문서 구독의 높은 표시 유형 데이터 레이블 옵션(이전의 데이터 품질 경고 구독 옵션)을 선택하여 이메일 구독의 민감도 레이블을 설정할 수 있습니다. 자세한 내용은 사이트 설정 참조에서 [뷰 및 통합 문서 구독의 높은 표시 유형 데이터 레이블](https://help.tableau.com/current/server-linux/ko-kr/sites_add.htm#data-quality-warnings-in-subscriptions)을 참조하십시오.

## 민감도 레이블을 설정할 수 있는 사용자

민감도 레이블을 설정하려면 다음 조건이 충족되어야 합니다.

- 서버 또는 사이트 관리자이어야 합니다. 또는
- 자산에 대한 덮어쓰기 기능이 있어야 합니다.

## 민감도 레이블 사용자 지정

기본 제공된 민감도 레이블은 _민감한 데이터_ 하나뿐입니다. Tableau Cloud 2023년 6월 및 Tableau Server 2023부터 관리자는 데이터 레이블 페이지의 레이블 관리자 또는 REST API를 사용하여 민감도 레이블을 만들거나 기존 레이블의 이름과 설명을 변경할 수 있습니다. 일반적으로, 이름 및 설명으로 다음이 추가됩니다.

- **공개**: 누구나 열람 가능합니다.
- **내부**: 회사 직원 및 계약직으로 제한됩니다. 이 데이터는 공개적으로 공유해서는 안 되지만 NDA(비밀 유지 계약)에 따라 고객, 파트너 및 다른 사람들과 공유할 수 있습니다.
- **기밀**: 승인된 직원 및 계약직 그룹이 사용할 수 있습니다. 이 데이터는 법률, 규정 또는 회사 MSA(마스터 서비스 계약)의 제한을 받지 않습니다. NDA에 따라 고객, 파트너 및 다른 사람들과 공유할 수 있습니다.
- **제한됨**: 승인된 직원 및 계약직 그룹만 사용할 수 있습니다. 이 데이터는 법률, 규정, NDA 또는 회사 MSA에 의해 제한될 수 있습니다.
- **미션 크리티컬**: 소수의 승인된 직원 및 계약직 그룹만 사용할 수 있습니다. 액세스 권한이 부여된 제3자에게는 강화된 계약 요건이 적용될 수 있습니다. 이 데이터는 거의 항상 법률, 규정, NDA 또는 회사 MSA에 의거해 제한됩니다.

자세한 내용은 [데이터 레이블 관리](https://help.tableau.com/current/server-linux/ko-kr/dm_labels_manage.htm)을 참조하십시오.