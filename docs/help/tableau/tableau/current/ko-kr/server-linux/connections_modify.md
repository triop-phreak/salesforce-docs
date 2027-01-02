---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f117a16050b76b89e160240da718d0aa67bbdbe4970520be72eac122bd17d3e6
title: Tableau Server에서 연결 편집
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/connections_modify.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/connections_modify.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de48a3825cac63bb191ef2916018dfee7d64e35725628d94360cfecc05b31c03
description: Edit published data source connection details like server, port, and credentials on Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server에서 연결 편집

관리자 및 데이터 원본 소유자는 게시된 데이터 원본이 기초 데이터에 연결하는 방법을 기술하는 정보를 관리할 수 있습니다. 이 정보에는 데이터베이스 서버 이름 또는 주소, 서버 포트, 데이터베이스 사용자 이름 및 연결에 암호가 내장되어 있는지 여부가 포함됩니다.

**참고:** 연결을 편집하는 기능은 데이터 원본에 대한 사용 권한이 아니라 기본적으로 사이트 역할에 의해 결정됩니다. 연결을 편집하려면 사이트 역할이 서버 관리자, 사이트 관리자 또는 Creator여야 합니다. 사이트 역할이 Creator 경우 데이터 원본 소유자이기도 해야 합니다.

1. 수정할 데이터 원본이 있는 사이트에 로그인하고 콘텐츠 탭에서 탐색 > 데이터 원본을 선택합니다.
2. 업데이트할 연결이 있는 데이터 원본의 이름을 선택합니다.
    
    필터를 표시하여 데이터 원본을 검색하거나 데이터 원본 목록의 범위를 좁힙니다. 서버 이름 및 데이터베이스 사용자 이름 필드에 입력한 값은 정규식으로 처리됩니다.
3. 연결 뷰에서 데이터 원본의 동작(…) 메뉴를 선택한 다음 연결 편집을 선택합니다.
    
    ![드롭다운 메뉴가 확장되어 연결 편집 옵션이 표시된 데이터 원본 연결 목록입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/ds_connect3.png)
    
    여러 데이터 원본을 편집하려면 편집하려는 데이터 원본을 선택한 다음 작업 메뉴와 연결 편집을 클릭합니다.
4. 연결 정보를 업데이트합니다.
    
    서버 이름에 IP 주소를 사용하려면 데이터베이스 또는 데이터베이스 드라이버가 해당 연결 유형을 지원하는지 확인하십시오. 지원하지 않는다면 데이터베이스 서버 이름을 입력하십시오.
    
    이 항목의 뒷부분에서 [Google, Salesforce 및 WDC 데이터에 대한 인증 유형](#google-sfdc-auth)도 참조하십시오.
    
    ![선택한 데이터 연결의 서버 이름, 서버 포트, 사용자 이름 및 비밀번호를 편집할 수 있는 옵션이 있는 연결 편집 대화 상자입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/ds_connect4.png)
    
    **참고:** 필요한 경우 사용자에게 비밀번호 입력 메시지 표시를 선택하면 버전 2021.4 이상에서 연결 테스트 단추가 사용되지 않도록 설정됩니다.
5. 저장을 클릭합니다.
6. 변경 사항을 적용하려면 브라우저 페이지를 새로 고치십시오.

## Google, Salesforce 및 WDC 데이터에 대한 인증 유형

Google BigQuery, Google Analytics, Salesforce.com 및 많은 WDC(웹 데이터 커넥터) 연결에서 OAuth 인증 표준을 사용합니다. 이 인증 표준에서는 “원시” 사용자 이름 및 암호 자격 증명 대신 보안 액세스 토큰을 사용합니다. OAuth를 사용할 경우 데이터베이스 자격 증명을 Tableau에 저장할 필요가 없으며 해당 데이터 원본에 연결하는 통합 문서를 만들거나 편집하려는 Tableau Desktop 사용자를 포함하여 모든 사용자가 이 액세스 토큰을 통해 연결합니다.

다음 섹션에서는 Google 및 Salesforce 연결 옵션에 대해 설명합니다. 웹 데이터 커넥터 옵션은 다양하지만 모든 옵션이 공급자의 웹 기반 로그인 양식을 통해 액세스 토큰을 설정하는 과정을 포함합니다.

### Google 인증 옵션

Google BigQuery 또는 Google Analytics 연결을 편집할 때 연결 편집 대화 상자에서 다음 옵션 중 하나를 선택합니다.

- 지정된 계정을 통해 인증하려면 연결에 Google BigQuery(또는 Google Analytics) 자격 증명 내장을 선택한 다음 목록에서 기존 계정을 선택하거나 지금 계정 인증...을 선택하여 새 계정을 추가합니다.
    
    새 계정을 추가할 때 Google 로그인 페이지가 나타납니다. 데이터베이스 자격 증명을 제공한 후 데이터에 대한 Tableau 접근을 확인하는 Google 메시지가 나타납니다. 수락을 클릭하면 데이터 연결에 사용할 접근 토큰이 반환됩니다.
    
    **참고**: Google 데이터 원본의 추출 항목을 만들 경우 이 첫 번째 옵션을 선택하면 새로 고침 작업을 예약할 수 있습니다.
- 사용자에게 Google BigQuery/Analytics 자격 증명 입력 메시지 표시를 선택하여 사용자에게 개별 액세스 토큰을 통해 연결하거나 연결할 때마다 로그인하도록 요구합니다.

### Salesforce.com 인증 옵션

**참고:** 이 옵션은 Tableau Server가 Salesforce의 OAuth에 저장된 자격 증명을 사용하도록 구성된 경우에만 적용됩니다. 서버가 이렇게 구성되지 않은 경우 위의 표준 프로세스를 사용하여 연결을 수정할 수 있습니다. OAuth에 저장된 자격 증명을 사용하도록 Tableau Server를 구성하는 방법에 대한 자세한 내용은 [Salesforce.com OAuth를 저장된 자격 증명으로 변경](https://help.tableau.com/current/server-linux/ko-kr/config_oauth_sfdc.htm)을 참조하십시오.

Salesforce.com 연결을 편집할 때 데이터 연결 편집 대화 상자에서 다음 옵션 중 하나를 선택할 수 있습니다.

- 기존 인증 방법을 사용하려면 연결에 내장된 Salesforce 사용자 이름 및 비밀번호를 선택합니다.
- OAuth 연결을 사용하고 새로 고침 작업을 예약하려면 Embedded Salesforce credentials in the connection(연결에 내장된 Salesforce 자격 증명)을 선택한 다음 목록에서 기존 계정을 선택하거나 Add a Salesforce Account(Salesforce 계정 추가)를 클릭하여 새 계정을 추가합니다.
    
    새 계정을 추가할 때 Salesforce.com 로그인 페이지가 나타납니다. 데이터베이스 자격 증명을 제공한 후 데이터에 대한 Tableau 접근을 확인하는 Salesforce.com 메시지가 나타납니다. Tableau 액세스를 허용하면 Salesforce.com에서 데이터가 연결되는 액세스 토큰을 만듭니다.
    
    ![선택한 데이터 연결을 편집하고 인증 자격 증명을 입력할 수 있는 설정입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/connections7a.png)
- 사용자가 연결할 때마다 Salesforce.com에 로그인하게 하려면 Salesforce 인증 안 함을 선택합니다. (이 옵션에서는 예약된 추출 새로 고침이 허용되지 않습니다.)

## 진행률 모니터링

연결 편집 대화 상자에서 변경 사항을 저장할 때 대화 상자에 진행률이 표시됩니다. 대화 상자를 닫으면 완료될 때까지 수정 작업이 백그라운드에서 진행됩니다. Tableau Server는 가능한 많은 변경 작업을 수행합니다. 모든 오류는 건너뛰지만 다른 변경 작업을 방해하지 않습니다. 예를 들어 서버 이름을 변경하고 여러 연결에 암호를 추가하려는 경우 서버 이름이 변경되며 통합 문서의 암호가 변경됩니다. 그러나 데이터 원본에 암호를 추가할 수 없으므로 데이터 원본의 암호는 변경되지 않습니다.

이 작업의 진행률을 확인하는 방법에 대한 자세한 내용은 [추출용 백그라운드 작업](https://help.tableau.com/current/server-linux/ko-kr/adminview_backgrnd.htm)을 참조하십시오.