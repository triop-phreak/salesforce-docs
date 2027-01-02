---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7bb7569aa3e65f054b27558ea2e42b9f6157080e57e6c4eb8715e073d67aef6e
title: 데이터에 연결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/basicconnectoverview.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/basicconnectoverview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ebaa452339e1e51f1c2c15deebb3154e52a43a060d9f8de93b3d1ffb43801491
description: Connect Tableau to data stored in files, databases, cubes, or cloud sources before building views.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터에 연결

뷰를 작성하고 데이터를 분석하기 전에 먼저 Tableau Desktop Public를 데이터에 연결해야 합니다.Tableau Desktop Public는 다양한 장소에 저장되어 있는 매우 다양한 데이터에 대한 연결을 지원합니다.예를 들어 데이터는 컴퓨터의 스프레드시트나 텍스트 파일 또는 엔터프라이즈의 서버에 있는 빅데이터, 관계형 또는 큐브(다차원) 데이터베이스에 저장되어 있을 수 있습니다.또는 미국 인구조사국(U.S. Census Bureau) 정보와 같은 웹에서 사용할 수 있는 공공 데이터나 Google Analytics, Amazon Redshift 또는 Salesforce 같은 클라우드 데이터베이스 원본에 연결할 수 있습니다.이 프로세스를 시각적으로 설명하는 [Tableau Desktop을 사용하여 데이터에 연결](https://www.tableau.com/ko-kr/learn/tutorials/on-demand/connecting-data-tableau-desktop?playlist=509089) 교육 동영상(3분)을 시청하십시오.

2019.3부터 Tableau Server 및 Tableau Cloud에서 Data Management 제공의 일부로 Tableau Catalog를 사용할 수 있습니다.Tableau Catalog를 환경에서 사용하도록 설정하면 게시된 데이터 원본에 연결하는 것에 더해 Tableau Desktop의 연결 패널에서 Tableau Server의 데이터베이스 및 테이블에 연결할 수 있습니다.Tableau Catalog에 대한 자세한 내용은 [Tableau Server](https://help.tableau.com/current/server/ko-kr/dm_catalog_overview.htm) 또는 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/dm_catalog_overview.htm) 도움말에서 "Tableau Catalog 정보"를 참조하십시오.2021.4부터 Data Management에 가상 연결(데이터에 대한 중앙 액세스 지점)이 포함됩니다.자세한 내용은 [Tableau Server](https://help.tableau.com/current/server/ko-kr/dm_vconn_overview.htm) 또는 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/dm_vconn_overview.htm) 도움말에서 "가상 연결 및 데이터 정책 정보"를 참조하십시오.

관련 리소스와 동영상은 [Tableau Desktop에서 데이터에 연결(영문)](https://www.tableau.com/ko-kr/learn/tutorials/on-demand/connecting-data-tableau-desktop?playlist=509089)을 참조하십시오.

## Tableau Desktop 및 Tableau Studio

Tableau Studio에서는 툴바에 있는 연결을 선택하여 데이터에 직접 연결할 수 있습니다.연결 메뉴에서 다음 연결 옵션 중 하나를 선택합니다.

게시된 데이터 원본: 지정된 Tableau Server 또는 Tableau Cloud 사이트를 보거나 연결합니다.

파일: 로컬 스프레드시트, 텍스트 또는 데이터 파일에 연결합니다.파일에 연결 대화 상자에서 파일을 업로드 영역으로 끌어다 놓거나 찾아보기를 클릭하여 컴퓨터에서 파일을 찾을 수 있습니다.

커넥터: 서버, 데이터베이스 또는 클라우드 응용 프로그램에 연결합니다.커넥터 대화 상자에서 Microsoft SQL Server, MySQL, Oracle, Amazon Redshift 등의 추천 커넥터 중에서 선택하거나 검색 표시줄을 사용하여 전체 엔터프라이즈 클라우드 및 데이터베이스 원본 목록에서 커넥터를 찾습니다.

저장된 데이터 원본: 저장된 데이터 원본에 연결합니다.저장된 데이터 원본 대화 상자에서 검색 표시줄을 사용하여 저장된 연결을 필터링하거나 목록에서 카드를 선택합니다.

Tableau Desktop을 시작하면 현재 사용할 수 있는 데이터 커넥터가 **시작** 페이지의 왼쪽 패널인 **연결** 패널에 나열됩니다.데이터 검색에서 Tableau Server를 선택하여 Tableau Server 또는 Tableau Cloud를 사용하는 데이터를 찾을 수 있습니다.파일 유형이 다음에 나열되고 일반적인 서버 유형 또는 최근에 연결한 서버가 나열됩니다.사용할 수 있는 데이터 커넥터의 전체 목록을 보려면 **기타**를 클릭합니다.

지원하는 파일 및 데이터베이스인 경우 해당 데이터 유형용으로 작성되고 최적화된 지정 커넥터가 제공됩니다.사용 중인 파일 또는 데이터베이스 유형이 연결에 나열되어 있으면 이 지정 커넥터를 사용하여 데이터에 연결합니다.사용 중인 파일 또는 데이터베이스 유형이 나열되어 있지 않은 경우 기타 데이터베이스(JDBC), 기타 데이터베이스(ODBC), 웹 데이터 커넥터 또는 Tableau 커넥터 SDK로 작성한 커넥터 플러그인을 사용하여 고유한 연결을 생성하는 옵션이 제공됩니다.Tableau는 이러한 옵션을 사용하여 생성한 연결을 제한적으로 지원합니다.

Tableau Desktop에서 지원하는 데이터 커넥터는 구입한 버전에 따라 다릅니다.자세한 내용은 Tableau 웹 사이트에서 [데이터 커넥터](https://help.tableau.com/current/pro/desktop/ko-kr/exampleconnections_overview.htm) 목록을 참조하십시오.데이터에 연결한 후 연결을 저장하여 **연결** 패널의 **저장된 데이터 원본** 섹션에 표시할 수 있습니다.

만들려는 각 데이터 연결마다 다른 정보를 제공할 수 있습니다.예를 들어 대부분의 데이터 연결에서 서버 이름과 로그인 정보를 제공해야 합니다.일부 데이터 연결에서는 [초기 SQL 실행](https://help.tableau.com/current/public/desktop/ko-kr/connect_basic_initialsql.htm) 문을 실행할 수 있으며 SSL 지원 서버에서는 연결할 때 SSL 필요 확인란을 선택해야 합니다.다음 섹션에서는 연결하려는 각 데이터 유형에서 제공해야 하는 구체적인 정보를 설명합니다.

**팁:** Tableau에서 클립보드를 사용하여 데이터를 복사하고 붙여 넣는 방식으로 빠르게 데이터 원본을 만들 수 있습니다.자세한 내용은 [클립보드 데이터로 데이터 원본 만들기 또는 새 연결 추가](https://help.tableau.com/current/public/desktop/ko-kr/clipboard_datasource.htm)를 참조하십시오.

## 새 커넥터 요청

Tableau에 데이터에 대한 지정(기본 제공) 커넥터가 없는 경우 Tableau 커뮤니티에서 요청하는 것이 좋습니다.커뮤니티의 [Ideas(아이디어)](https://community.tableau.com/community/ideas)에서 필요한 커넥터를 검색하여 이전에 요청된 적이 있는지 확인하고.있으면 해당 기능에 투표하고 없으면 새로 추가하십시오.Tableau에서는 커뮤니티의 아이디어를 정기적으로 검토하여 제품에 추가해야 할 기능을 결정합니다.

## 이 섹션의 다른 문서