---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 23e4cca06b9ba20056c878027d37e259cf6141094760e89b89bb7c590c5ebbb2
title: 인증을 사용하여 신뢰할 수 있는 데이터를 쉽게 찾을 수 있도록 지원
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/datasource_certified.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/datasource_certified.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 21fa4639d4ff981e49820508b70911270de044c52a32b0bc509c6046c3c5f085
description: Certify data sources to help users find trusted, recommended data on Tableau Server or Tableau Cloud.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 인증을 사용하여 신뢰할 수 있는 데이터를 쉽게 찾을 수 있도록 지원

여러 게시자가 있는 셀프 서비스 환경에서 Tableau Server의 프로젝트가 유사한 이름의 여러 콘텐츠를 포함하거나, 동일하거나 유사한 기초 데이터에 기반하거나, 관련 정보가 없이 게시되는 경우가 많습니다. 이런 경우 분석가가 어떤 데이터를 사용해야 하는지 확인하기가 어려울 수 있습니다.

사용자가 신뢰할 수 있고 분석 유형에 권장되는 데이터를 쉽게 찾을 수 있도록 조직의 데이터 표준을 준수하는 데이터를 _인증_할 수 있습니다.

인증은 큐레이션을 통해 데이터의 수준을 올리는 방법을 제공하여 [권장안 교육 일정](https://help.tableau.com/current/server-linux/ko-kr/maintenance_set.htm#Recommendations_admin) 기능을 보완합니다.

Tableau Server 또는 Tableau Cloud용 Data Management 라이선스가 있으면 게시된 데이터 원본을 인증하는 것에 더해 다음을 수행할 수 있습니다.

- Tableau Catalog를 사용하는 경우 Tableau 콘텐츠에 연결된 데이터베이스 및 테이블을 인증할 수 있습니다. (Tableau Catalog에 대한 자세한 내용은 [Tableau Server](https://help.tableau.com/current/server/ko-kr/dm_catalog_overview.htm) 또는 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/dm_catalog_overview.htm) 도움말에서 "Tableau Catalog 정보"를 참조하십시오.)
- Tableau 2022.1부터 가상 연결 및 가상 연결 테이블을 인증할 수 있습니다.

## 인증을 사용하여 신뢰할 수 있는 데이터를 쉽게 찾을 수 있게 만드는 방법

자산을 인증하면 사용자가 자산을 보는 위치에 따라 녹색 배지 또는 녹색 확인 표시가 나타납니다.

![데이터베이스의 인증 배지](/tableau/current/ko-kr/server-linux/ko-kr/Img/datasource_cert_badge_1.png)

![웹 작성 또는 Desktop에 표시되는 데이터 원본의 인증 배지](/tableau/current/ko-kr/server-linux/ko-kr/Img/datasource_cert_badge_2.png)

![서버 목록 뷰에 표시되는 데이터 원본의 인증 배지](/tableau/current/ko-kr/server-linux/ko-kr/Img/datasource_cert_badge_3.png)

인증된 데이터 원본은 검색 결과에서 순위가 더 높으며 권장 데이터 원본에 추가됩니다.

또한 인증 상태에 대한 참고 사항을 제공할 수 있습니다. 이러한 참고는 사용자가 배지를 클릭할 때 표시되거나 웹 작성 또는 Tableau Desktop에서 데이터 원본 아이콘 위로 마우스오버할 때 도구 설명에 표시됩니다. 이 정보는 데이터 원본을 인증한 사용자도 보여줍니다.

![](/tableau/current/ko-kr/server-linux/ko-kr/Img/datasource_cert_badge_tooltip.png)

## 인증을 위한 데이터 선택 지침 만들기

대부분의 Tableau 기능과 마찬가지로, 인증은 유연성이 높습니다. 조직을 위해 자산을 인증하는 시기를 결정하는 데 사용되는 기준을 정의할 수 있습니다. 그 과정에서 지침을 문서화하여 공유할 수 있습니다. 이러한 지침이 있으면 귀하를 비롯한 다른 관리자 및 프로젝트 리더가 일관되게 인증 방식을 선택할 수 있습니다. 또한 지침은 사용자가 인증의 의미를 이해하는 데에도 도움이 됩니다.

모든 프로젝트에 대해 동일한 인증 기준을 사용하든지, 아니면 프로젝트마다 고유한 기준을 정의하든지와 상관없이 중요한 것은 환경에서 인증의 의미가 명확해야 한다는 것입니다.

## 데이터를 인증할 수 있는 사용자

데이터 원본을 인증하려면 다음 조건이 충족되어야 합니다.

- 서버 또는 사이트 관리자이어야 합니다. _또는_
- Explorer(게시 가능) 또는 Creator 사이트 역할이 _있는_ 프로젝트 소유자이거나 인증하려는 데이터가 포함된 프로젝트에 대한 프로젝트 리더 기능이 있어야 합니다.

가상 연결 및 가상 연결 테이블을 인증하려면 환경에 Data Management 라이선스가 있고 다음 조건을 충족해야 합니다.

- 서버 또는 사이트 관리자이어야 합니다. _또는_
- Explorer(게시 가능) 또는 Creator 사이트 역할이 _있는_ 프로젝트 소유자이거나 인증하려는 데이터가 포함된 프로젝트에 대한 프로젝트 리더 기능이 있어야 합니다.

데이터베이스 또는 테이블을 인증하려면 환경이 Tableau Catalog를 사용하도록 설정되어 있어야 하고 다음 조건을 충족해야 합니다.

- 서버 또는 사이트 관리자이어야 합니다. _또는_
- 데이터베이스 또는 해당 데이터베이스 내의 모든 테이블을 인증하기 위한 데이터베이스 사용 권한 설정 기능이 있어야 합니다.

## 데이터 인증 방법

인증할 수 있는 데이터는 보유한 사용 권한과 사용 중인 환경에서 Data Management 라이선스 및 Tableau Catalog를 사용하도록 설정했는지 여부에 따라 달라집니다.

- 사용 권한이 있는 모든 사용자는 데이터 원본을 인증할 수 있습니다.
- Data Management 라이선스가 있는 경우 사용 권한이 있는 모든 사용자는 가상 연결과 가상 연결 테이블도 인증할 수 있습니다.
- Data Management 라이선스와 Tableau Catalog를 사용하도록 설정하면 사용 권한이 있는 사용자도 데이터베이스, 테이블 및 파일을 인증할 수 있습니다.

자산을 인증하려면 다음을 수행합니다.

참고: Tableau Cloud 2024년 2월 및 Tableau Server 2024.2부터 각 레이블 유형에 대한 별도의 대화 상자 대신 통합된 데이터 레이블 대화 상자를 사용하여 인증을 추가 및 제거합니다. 데이터 레이블 대화 상자에 대한 자세한 내용은 [데이터 레이블 대화 상자](https://help.tableau.com/current/server-linux/ko-kr/dm_labels.htm#data-labels-dialog)를 참조하십시오.

1. 자산을 검색하거나 탐색합니다. 탐색하는 단계는 인증하려는 자산의 유형에 따라 다릅니다.
    - 데이터 원본 또는 가상 연결 - 탐색 페이지에서 모든 데이터 원본 또는 모든 가상 연결을 선택합니다.
    - 가상 연결 테이블 - 탐색 페이지에서 모든 가상 연결을 선택하고 인증하려는 가상 연결 테이블이 포함된 가상 연결을 선택합니다. 그런 다음 가상 연결 테이블을 선택합니다.
    - 데이터베이스 또는 테이블 - 탐색 페이지에서 데이터베이스나 테이블로 이동합니다. 또는 외부 자산 페이지에서 데이터베이스 및 파일 또는 테이블 및 개체를 선택합니다.
2. 페이지에서 인증하려는 자산 이름 옆에 있는 추가 작업 메뉴(...)를 선택합니다.
3. 데이터 레이블 > 인증(또는 Tableau Server 2023.1 이하에서 인증 편집)을 선택합니다.
4. 인증됨 확인란을 선택합니다. (이전 버전의 Tableau Server에서는 스위치가 사용됩니다.)
5. 원하는 경우 메시지를 추가합니다. 메시지는 사용자에게 인증 상태에 대한 컨텍스트, 데이터의 의도된 용도 또는 기타 도움이 되는 정보를 제공합니다. 앞서 [인증을 사용하여 신뢰할 수 있는 데이터를 쉽게 찾을 수 있게 만드는 방법](#certify-how-it-helps)에서 설명한 것처럼, 메시지 섹션에 추가한 정보는 인증 배지 또는 도구 설명에 나타납니다. 굵게, 밑줄, 기울임꼴 등 메시지의 텍스트에 서식을 지정할 수 있으며 링크나 이미지를 포함할 수 있습니다. 텍스트 서식 팁을 보려면 저장 단추 위에 있는 정보 (i) 아이콘을 클릭합니다. (Tableau Cloud 2024년 2월부터 메시지는 선택 사항입니다. 이전 버전의 Tableau Cloud 및 Tableau Server에서는 필수 항목이었습니다.)
    
    ![](/tableau/current/ko-kr/server-linux/ko-kr/Img/datasource_cert_certify_checkbox.png)
6. 저장을 선택합니다.

## 인증 사용자 지정

Tableau Cloud 2023년 6월 및 Tableau Server 2023.3부터 관리자는 데이터 레이블 페이지의 레이블 관리자 또는 REST API를 사용하여 인증 대화 상자에서 사용자에게 표시되는 인증 설명을 변경할 수 있습니다. 더 자세한 내용은 [데이터 레이블 관리](https://help.tableau.com/current/server-linux/ko-kr/dm_labels_manage.htm)를 참조하십시오.