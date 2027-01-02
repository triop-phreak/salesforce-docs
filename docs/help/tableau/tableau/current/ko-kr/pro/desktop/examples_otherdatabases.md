---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8fe0c6676ab4902e6ac18c7e58c973d7759c21e57dcabaee267507f84ba401a5
title: 기타 데이터베이스(ODBC)
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_otherdatabases.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_otherdatabases.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a03143bcda62de69e097b8f07788605e8926e9acb3d52a4c9a0c6cf7f399d23
description: Connect Tableau to other databases using a generic ODBC connection.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 기타 데이터베이스(ODBC)

Tableau를 시작할 때 연결에서 Tableau Desktop이 지원하는 파일 및 데이터베이스 유형을 볼 수 있습니다. 전체 목록을 보려면 자세히를 선택합니다. 지원하는 파일 및 데이터베이스인 경우 해당 데이터 원본용으로 작성되고 최적화된 기본 제공 커넥터가 제공됩니다.

**중요:** 사용 중인 파일 또는 데이터베이스 유형이 연결에 나열되어 있으면 이 지정 커넥터를 사용하여 데이터에 연결합니다.

사용 중인 파일 또는 데이터베이스 유형이 연결에 나열되지 않는 경우 기타 데이터베이스(ODBC) 커넥터를 사용하여 연결할 수 있습니다. ODBC(Open Database Connectivity)는 데이터베이스에 연결하는 표준적인 방식입니다. 연결하려는 데이터베이스 드라이버가 ODBC 표준을 구현하는 경우 해당 데이터베이스의 ODBC 드라이버와 Tableau 기타 데이터베이스(ODBC) 커넥터를 사용하여 Tableau를 데이터에 연결할 수 있습니다.

**참고**: Tableau Desktop 버전 2023.3 이상에서는 32비트 ODBC 드라이버가 더 이상 지원되지 않습니다. DSN(데이터 원본 이름) 및 드라이버 드롭다운 메뉴에는 64비트 드라이버만 나타납니다.

**참고**: Tableau Prep Builder 버전 2019.2.2는 기타 데이터베이스 ODBC 커넥터를 사용한 데이터 연결을 지원합니다. 그러나 Tableau Desktop과 동일한 기능을 지원하지는 않습니다. Tableau Prep Builder의 경우 Tableau Prep Builder 온라인 도움말에서 [ODBC를 사용하여 연결](https://help.tableau.com/current/prep/ko-kr/prep_connect.htm#odbc)의 지침을 따르십시오.

## 연결 만들기

ODBC 드라이버를 사용하여 데이터에 연결하려면 다음을 수행합니다.

1. Tableau를 시작하고 연결에서 기타 데이터베이스(ODBC)를 선택합니다. 데이터 연결의 전체 목록을 보려면 서버에 연결 아래에서 자세히를 선택합니다.
2. 연결을 하는 데 필요한 정보를 입력합니다.
    
    테이블 또는 스키마 이름이 나열되어 있지 않은 경우 검색 아이콘을 클릭하거나, 텍스트 상자에 이름을 입력하고 검색 아이콘을 클릭한 후 해당 이름을 선택합니다.

**참고:** 기타 데이터베이스(ODBC)를 사용하여 데이터베이스에 연결할 때 결과가 다를 수 있으며 Tableau Desktop 기능과의 호환성이 보장되지 않습니다.

연결이 예상대로 작동하는 경우 분석을 시작할 수 있습니다. 기능 및 성능을 향상시키기 위해 ODBC 연결을 사용자 지정해야 하는 경우에는 [기타 데이터베이스(ODBC)](#see_also)의 문서를 참조하십시오.

## 게시 및 교차 플랫폼 이식성을 위한 구성

일반 ODBC 연결을 사용하여 작업할 때 생성한 통합 문서 및 데이터 원본을 다른 컴퓨터 및 플랫폼에서 사용할 수 있게 하려면 추가 구성이 필요합니다.

게시 및 교차 플랫폼 이식성

- 시스템 간에서 달라지는 드라이버 및 구성을 수용하려면 DSN(데이터 원본 이름)을 사용하는 것이 좋습니다.
- 통합 문서 또는 데이터 원본 연결과 일치하도록 드라이버와 DSN을 설치하고 구성해야 합니다.

> [!IMPORTANT]
> 
> **중요:** DSN을 설정하는 경우 민감한 데이터(예: 사용자 이름 및 암호)가 로그에 일반 텍스트로 나타나고 로그에 액세스할 수 있는 모든 사용자가 읽을 수 있다는 것에 유의하십시오.

예를 들어 Ashley Garcia는 자신의 Windows 컴퓨터에 설치된 ODBC 드라이버와 연결된 DSN을 사용하여 연결하는 기타 데이터베이스(ODBC) 데이터 원본을 만듭니다. 다음은 Ashley가 만든 데이터 원본 이름을 포함한 데이터 원본 구성의 예입니다.

![데이터 원본 이름, 설명, 서버, 포트, 사용자, 비밀번호 및 데이터베이스에 대한 필드가 있는 ODBC 데이터 원본에 대한 구성 창입니다. 이 창에는 세부 정보, 확인, 취소, 도움말을 위한 단추도 있습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/odbc_dsn.png)

Ashley는 다른 사람들이 이 데이터 원본을 사용할 수 있게 만들기 위해 몇 가지 작업을 수행할 수 있습니다.

- Tableau Server에 데이터 원본을 게시할 수 있습니다. 이 작업을 수행할 때 Ashley는 Tableau Server 관리자에게 Ashley 자신과 다른 사용자들이 데이터 원본에 액세스할 수 있도록 Tableau Server 컴퓨터에서 동일한 DSN을 만들고 관련 ODBC 드라이버를 설치해 달라고 요청해야 합니다.
- Ashley는 동료 작업자들에게 이메일로 데이터 원본을 보낼 수 있습니다. 또한 동료 작업자들에게 Tableau Desktop에서 데이터 원본을 열려면 먼저 사용하는 컴퓨터에 관련 ODBC 드라이버를 설치하고 동일한 DSN을 만들어야 한다는 것을 알려주어야 합니다.

기타 데이터베이스(ODBC) 커넥터를 사용하여 만든 통합 문서나 데이터 원본을 열 때 워크스테이션이 올바르게 구성되어 있지 않은 경우(예: 통합 문서 또는 데이터 원본의 DSN이 구성되어 있지 않거나, ODBC 드라이버가 설치되지 않은 경우)`Generic ODBC requires additional configuration`로 시작하는 오류 메시지가 나타납니다. 이 오류를 해결하려면 통합 문서 또는 데이터 원본 게시자나 Tableau Server 관리자에게 연락하여 통합 문서 또는 데이터 원본과 일치하는 DSN 및 ODBC 드라이버 정보를 구해야 합니다. 그런 다음 사용하는 컴퓨터에 드라이버를 설치하고 DSN을 구성합니다.

### DSN 만들기

DSN을 만드는 방법은 운영 체제에 따라 다릅니다.

- Windows. ODBC 드라이버 관리자를 사용하여 DSN을 만듭니다.
- OS X. ODBC Manager 유틸리티를 사용하여 DSN을 만듭니다. Mac에 이 유틸리티가 설치되어 있지 않은 경우 [http://www.odbcmanager.net/](http://www.odbcmanager.net/) 등에서 다운로드할 수 있습니다. 또한 수동으로 odbc.ini 파일을 편집할 수도 있습니다.
- Linux. odbc.ini 파일을 편집하여 DSN을 수동으로 만듭니다.
    
    **참고**: DSN을 만드는 방법에 대한 구체적인 지침에 대해서는 운영 체제의 설명서를 검토하십시오.

DSN을 만드는 방법에 대한 구체적인 지침에 대해서는 운영 체제의 설명서를 참조하십시오.

## Tableau의 기타 데이터베이스(ODBC) 연결 지원

Tableau는 기타 데이터베이스(ODBC)를 사용하는 연결에 대해 제한적인 고객 지원을 제공합니다. 예를 들어 지원 부서는 Tableau 설명서에 포함된 샘플 코드나 Tableau Desktop에서는 작동하지만 Tableau Server에서는 작동하지 않는 연결에 대한 지원을 제공합니다. 하지만 사용자 지정 TDC 파일의 작성이나 디버깅에 대한 지원은 제공하지 않습니다. 도움이 필요한 경우 이 섹션의 다른 항목을 검토할 수 있으며 [Tableau 개발자 커뮤니티 포럼](https://community.tableau.com/s/topic/0TO4T000000QFApWAO/odbc-connection)에 질문을 제출하고 도움을 요청할 수 있습니다.

## 이 섹션의 다른 문서