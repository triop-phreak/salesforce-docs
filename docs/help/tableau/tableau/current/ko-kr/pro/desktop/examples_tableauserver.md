---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8f5e7cf4be50a7fa0d902c455b0bcf142d3877c1629046f487089758d9f7534
title: Tableau Server 또는 Cloud를 사용하여 데이터에 연결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_tableauserver.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_tableauserver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b558e0d7cafce2f2f62fd5bf926deb8112c74cfba5b1979d5df465772bced9a2
description: Connect to published data sources by signing in to Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 또는 Cloud를 사용하여 데이터에 연결

사용자 환경에서 Tableau Catalog가 사용하도록 설정되어 있는 경우 추가 연결 옵션이 있습니다.자세한 내용은 [Tableau Server](https://help.tableau.com/current/server/ko-kr/dm_catalog_overview.htm) 또는 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/dm_catalog_overview.htm) 도움말의 'Tableau Catalog 정보', [Tableau Server](https://help.tableau.com/current/server/ko-kr/dm_vconn_overview.htm) 또는 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/dm_vconn_overview.htm) 도움말의 '가상 연결 및 데이터 정책 정보' 그리고 Tableau Prep Builder 도움말의 [게시된 데이터 원본에 연결](https://help.tableau.com/current/prep/ko-kr/prep_connect.htm#published_datasource)을 참조하십시오.

## Tableau Desktop에서 연결

1. Tableau Desktop을 시작하고 연결 패널의 데이터 검색에서 Tableau Server를 선택합니다.
2. Tableau Server에 연결하려면 서버 이름을 입력한 다음 연결을 선택합니다.
    
    Tableau Cloud에 연결하려면 빠른 연결에서 Tableau Cloud를 선택합니다.
    
    ![Tableau Server 로그인 대화 상자](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/examples_tableau_server_sign_in.png)
    
    **팁:** 로그아웃하지 않은 경우 Tableau Desktop이 서버 연결을 저장하므로 3단계를 건너뛸 수 있습니다.또한 Tableau Server가 Kerberos를 사용하도록 설정되어 있고 컴퓨터에 유효한 자격 증명이 있는 경우 이 과정도 건너뛸 수 있습니다.자세한 내용은 [Tableau Cloud 또는 Tableau Server에 대한 Tableau Desktop 연결 자동 유지](https://help.tableau.com/current/pro/desktop/ko-kr/sign_in_server.htm#Automati)를 참조하십시오.
3. 로그인하려면
    - Tableau Server의 경우 사용자 이름과 암호를 입력합니다.
    - Tableau Cloud의 경우 이메일 주소와 비밀번호를 입력합니다.
4. 연결할 데이터를 선택합니다.데이터 검색 대화 상자에는 인기 있는 여러 콘텐츠의 스크롤 가능한 목록이 표시됩니다.Data Management 라이선스가 있는 경우 가상 연결을 사용하여 데이터에 연결할 수 있고, Data Management가 있고 Tableau Catalog를 사용하는 경우 데이터베이스, 파일 및 테이블과 같은 외부 자산에도 연결할 수 있습니다.
    
    반응형 검색 필드에는 텍스트를 입력할 때 업데이트되는 제안 목록이 표시됩니다.필터 검색에서는 데이터 유형, 인증 상태 또는 선택한 데이터 유형에 따른 기타 필터로 결과를 필터링할 수 있습니다.예를 들어 일부 데이터 유형의 경우 태그, 연결 유형, 데이터 품질 경고 또는 기타 기준으로 필터링할 수 있습니다.이전 버전의 대화 상자와 약간 다르게 작동하지만 전반적인 기능은 유사합니다.
    
    ![데이터 검색 페이지](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/search_for_data_desktop.png)
    
    참고:
    
    - 연결 사용 권한이 없는 데이터는 사용할 수 없습니다(회색).
    - 외부 자산(데이터베이스, 파일 및 테이블)은 Catalog 수집이 완료될 때까지 사용할 수 없습니다(회색).
    - 큐브(다차원) 데이터 원본을 선택한 경우 로컬 복사본 만들기 대화 상자가 나타나며, 먼저 데이터의 로컬 복사본을 만들어야 분석을 시작할 수 있습니다.
    - 웹 작성에서는 Tableau Desktop이 지원하는 데이터 커넥터의 하위 집합에 대한 연결을 설정할 수 있습니다.데이터 원본, 데이터베이스, 파일 또는 테이블이 회색으로 표시되는 경우 Tableau Server 또는 Tableau Cloud에서 연결할 수 없습니다.하지만 이 경우에도 올바른 사용 권한이 있다면 Tableau Desktop 연결 패널에서 연결할 수 있습니다.
5. 연결하려는 데이터를 선택한 후 연결을 클릭합니다.
6. 시트 탭을 선택하여 분석을 시작합니다.

Tableau Server 또는 Tableau Cloud에 게시된 데이터 원본이 Tableau 아이콘과 함께 데이터 패널에 표시됩니다.

![Tableau 아이콘의 예](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/examples_tableau_server_icon.png)

예를 들어 오프라인으로 작업하거나 원본을 수정하지 않고 데이터 원본을 변경하려는 경우 데이터 원본의 로컬 복사본을 다운로드할 수 있습니다.로컬 복사본을 다운로드하려면 데이터 메뉴에서 데이터 원본을 선택한 다음 로컬 복사본 만들기를 선택합니다.데이터 원본의 복제본이 데이터 패널에 추가됩니다.

## Mac 로그인

Mac에서 Tableau Desktop을 사용할 경우 연결할 서버 이름을 입력할 때 mydb 또는 mydb.test와 같은 상대적인 도메인 이름 대신 mydb.test.ourdomain.lan과 같은 정규화된 도메인 이름을 사용하십시오.

다른 방법으로, Mac 컴퓨터의 도메인 검색 목록에 도메인을 추가합니다. 이렇게 하면 연결할 때 서버 이름만 제공하면 됩니다. 도메인 검색 목록을 업데이트하려면 시스템 환경 설정 > 네트워크 > 고급으로 이동한 후 DNS 탭을 엽니다.

## 웹 작성 환경에서 게시된 데이터 원본에 연결

Tableau에서 사용할 데이터 연결을 만들고 사용자 지정한 Tableau Desktop 사용자는 Tableau Server 또는 Tableau Cloud에 데이터 원본을 게시할 수 있습니다.데이터 원본을 게시하면 동료와 데이터를 공유하고, Tableau Desktop을 사용하지 않지만 웹 편집 환경에서 통합 문서를 편집할 수 있는 사용 권한이 있는 사용자와도 데이터를 공유할 수 있습니다.

브라우저에서 통합 문서를 편집할 수 있는 사용 권한이 있는 경우 Tableau Server 또는 Tableau Cloud에 로그인한 상태에서 다음 단계에 따라 게시된 데이터 원본에 연결합니다.자세한 내용은 [웹에서 Tableau 뷰 편집](https://help.tableau.com/current/pro/desktop/ko-kr/web_author_build_view.htm) 및 [웹에서 Tableau 사용](https://help.tableau.com/current/pro/desktop/ko-kr/web_author_home.htm)을 참조하십시오.

**참고:** 데이터에 연결하려면 뷰를 만들고 편집할 수 있는 사용 권한이 있어야 합니다.

### 기존 뷰에 더 많은 데이터 추가

1. Tableau Server 또는 Tableau Cloud 사이트에서 편집할 뷰를 선택합니다.
2. 편집 모드에서 새 데이터 원본 아이콘 ![새 데이터 원본 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/datasource_using1.png)을 클릭합니다.
3. 데이터에 연결 페이지에서 보고 선택할 수 있는 옵션은 사용 권한에 따라 달라집니다.
    - 이 사이트 기반.목록에서 게시된 데이터 원본을 선택한 다음 데이터 원본 추가를 선택합니다.
        
        환경이 Tableau Catalog를 사용하도록 설정된 경우 콘텐츠 유형 드롭다운 목록에서 데이터 원본, 데이터베이스 및 파일 또는 테이블 및 개체를 선택할 수 있습니다.그런 다음 연결하려는 데이터를 선택하고 연결을 클릭합니다.
    - 파일.파일을 끌어 놓거나 컴퓨터에서 파일을 업로드합니다.
    - 커넥터.나열된 커넥터 중 하나를 사용하여 데이터에 연결합니다.

### 게시된 데이터 원본을 사용하여 통합 문서 만들기

새 통합 문서를 만들 때에도 게시된 데이터 원본에 연결할 수 있습니다.

1. Tableau Server 또는 Tableau Cloud 사이트에서 탐색 페이지로 이동하고 드롭다운 목록에서 모든 데이터 원본을 선택합니다.
2. 목록에서 사용하려는 데이터 옆에 있는 확인란을 선택합니다.
3. 페이지 맨 위에 있는 작업 드롭다운 메뉴에서 새 통합 문서를 선택합니다.

웹 작성 환경에서 데이터에 연결하는 것에 대한 자세한 내용은 [Creator: 웹에서 데이터에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/creator_connect.htm)을 참조하십시오.