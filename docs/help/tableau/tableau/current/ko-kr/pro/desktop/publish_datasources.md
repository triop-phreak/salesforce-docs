---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 702defb6c49f8058bcf011eeea9d19cd41b3a9cab8cd12d8287e8a6182a7598d
title: 데이터 원본 게시
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/publish_datasources.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/publish_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e85c5e672353cafad7fc754c08fc9303fa6ca5d4ce64b2848e16cf91286d6ff
description: Publish a data source to Tableau Server or Tableau Cloud to share it.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 원본 게시

데이터 원본을 다른 사용자가 사용할 수 있도록 만들었으면 Tableau Server 또는 Tableau Cloud에 데이터 원본을 게시할 수 있습니다. 데이터 원본이 Tableau Server 또는 Tableau Cloud에 게시한 통합 문서에 있는 경우 데이터 원본이 내장된 Excel 또는 텍스트 파일이라면 저장하여 사용하게 만들 수 있습니다. 자세한 내용은 [웹에서 데이터 원본 게시](https://help.tableau.com/current/pro/desktop/ko-kr/publish_datasource_on_web.htm)을 참조하십시오.

**참고:** 데이터 원본을 만드는 최상의 방법과 언제 추출을 만들어야 하는지에 대한 자세한 내용은 [게시된 데이터 원본을 위한 최상의 방법](https://help.tableau.com/current/pro/desktop/ko-kr/publish_datasources_about.htm)을 참조하십시오.

## 일반 게시 단계

다음 단계에서는 게시하려는 서버 또는 데이터 유형에 관계없이 사용되는 게시 작업 흐름을 개략적으로 보여 줍니다. 이러한 단계를 통해 인증 유형과 [Tableau Bridge 사용](#bridge)에 대한 추가적인 정보를 알 수 있습니다.

1. 서버 > 데이터 원본 게시를 선택합니다.
    
    통합 문서가 여러 데이터 원본에 연결되는 경우 데이터 원본 게시 하위 메뉴에서 필요한 데이터 원본을 선택합니다.
    
    ![](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/publish_datasource_publish.png)
2. 아직 Tableau Server 또는 Tableau Cloud에 로그인하지 않은 경우 지금 로그인합니다.
    
    로그인하는 방법은 관리자가 환경을 설정한 방식에 따라 달라집니다. 자세한 내용은 [Tableau Desktop에서 Tableau Server 또는 Tableau Cloud에 로그인](https://help.tableau.com/current/pro/desktop/ko-kr/sign_in_server.htm)을 참조하십시오.
3. 데이터 원본 게시 대화 상자에서 다음을 수행합니다.
    
    - 프로젝트에서 게시하려는 프로젝트를 선택하고 데이터 원본 이름을 입력합니다.
    - 설명 및 태그에서 데이터 원본을 쉽게 찾을 수 있도록 설명 및 태그를 추가합니다.
        
        쉼표 또는 공백을 사용하여 태그를 구분합니다. 공백을 포함하는 태그를 추가하려면 태그를 따옴표로 묶습니다(예: “Sales Quotes”).
    - 추출을 게시하는 경우 새로 고침 일정에서 추출 데이터가 최신 상태를 유지하도록 새로 고침 일정을 선택하는 옵션을 사용할 수 있습니다. 여기서 일정을 선택하지 않은 경우 게시한 후 Tableau Server에서 일정을 선택할 수 있습니다.
        
        **참고:** 데이터 원본 페이지에서 게시하거나 Tableau Cloud에 게시하는 경우 이 옵션을 사용할 수 없습니다.
    - 사용 권한에는 기본 프로젝트 설정을 사용합니다.
        
        일반적으로 서버의 사용 권한은 사이트 관리자가 관리합니다. 사용하는 데이터 원본에 예외를 두고 싶다면 관리자와 상의하여 가장 좋은 방법을 결정하고 [데이터 원본 또는 통합 문서를 게시할 때 사용 권한 설정](https://help.tableau.com/current/pro/desktop/ko-kr/publish_workbooks_permissions_add.htm#permissions)을 참조하십시오.
    - 데이터에 액세스하기 위한 자격 증명을 제공해야 하는 경우 인증에서 데이터를 서버에 게시할 때 인증을 처리하는 방법을 지정할 수 있습니다.
        
        ![](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/publish_datasource_select_auth.png)
        
        데이터 원본에 액세스할 때 사용할 수 있는 옵션은 게시하는 데이터 유형과 게시 대상이 Tableau Server인지, 아니면 Tableau Cloud인지에 따라 달라집니다.
        
        대화 상자 아래쪽에 나타나는 정보를 통해 추가적인 조치를 취해야 하는지 여부를 알 수 있습니다. 예를 들어 데이터 공급자의 인증 목록에 Tableau Cloud를 추가해야 할 수 있습니다.
        
        인증 유형에 대한 자세한 내용은 [게시된 데이터 액세스를 위한 자격 증명 설정](https://help.tableau.com/current/pro/desktop/ko-kr/publishing_sharing_authentication.htm#auth-types)을 참조하십시오.
4. Windows의 매핑된 드라이브에 있거나 서버에서 사용할 수 없는 이미지를 사용하는 파일 기반 데이터를 게시하는 경우 외부 파일 포함을 선택합니다.
    
    외부 파일을 포함하면 파일의 복사본이 데이터 원본의 일부로 서버에 저장됩니다. Excel과 같은 파일 기반 데이터에 대한 연결이 포함된 다중 연결 데이터 원본의 추출을 게시할 때에도 파일의 복사본이 서버에 저장되고 데이터 원본의 일부로 포함됩니다. 다중 연결 데이터 원본의 추출 게시가 미치는 영향에 대한 자세한 내용은 [데이터 조인](https://help.tableau.com/current/pro/desktop/ko-kr/joining_tables.htm#include)을 참조하십시오.
    
    외부 파일을 서버에 게시하지 않으려면 데이터 원본이 전체 UNC 경로를 참조하도록 연결 정보를 변경합니다. 예를 들어 D:\\datasource.xls에 연결하는 대신 \\\\filesrv\\datasource.xls에 연결합니다.
5. 기본적으로 게시 프로세스 중에 Tableau가 새로운 게시된 데이터 원본을 사용하도록 통합 문서 연결을 업데이트합니다. 또한 로컬 데이터 원본도 닫습니다.
    
    이렇게 하는 대신 로컬 데이터 원본을 계속 사용하려면 게시된 데이터 원본을 사용하도록 통합 문서 업데이트 확인란을 선택 취소합니다.
    
    ![](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/publish_datasource_replace.png)
    
    **참고:** 데이터 원본을 게시한 후 실행 취소를 선택하면 Tableau가 로컬 데이터 원본을 사용하도록 되돌리지만 데이터 원본은 게시된 상태를 유지하게 됩니다. 또한 사용자가 큐브(다차원) 데이터 원본을 Tableau Server에 게시할 때 로컬 데이터 원본이 바뀌지 않습니다. (Tableau Cloud는 큐브 데이터 원본 게시를 지원하지 않습니다.)
6. 게시를 클릭합니다.
    
    게시가 완료되면 웹 브라우저에서 데이터 원본에 대한 데이터에 질문(Ask Data)이 열립니다. 그러면 질문을 통해 자동으로 비주얼리제이션을 만들 수 있습니다. 자세한 내용은 [데이터에 질문(Ask Data)을 사용하여 자동으로 뷰 작성](https://help.tableau.com/current/pro/desktop/ko-kr/ask_data.htm)을 참조하십시오.
7. (선택 사항) 서버에 새로 고침 일정을 설정합니다. 자세한 내용은 다음 항목을 참조하십시오.
    
    - [Tableau Server에서 새로 고침 예약](https://help.tableau.com/current/server/ko-kr/schedule_add.htm)
    - [Tableau Cloud에서 새로 고침 예약](https://help.tableau.com/current/online/ko-kr/schedule_add.htm)
    - Tableau Bridge를 사용한 새로 고침 예약 - 아래의 섹션을 참조하십시오.

## 온프레미스 데이터 게시(Tableau Cloud만 해당)

Tableau Cloud에 게시한 후 온프레미스 데이터에 연결하는 데이터 원본을 최신 상태로 유지하려면 Tableau Bridge가 필요합니다. Tableau Cloud는 Bridge를 사용하여 Tableau Cloud와 사설망 내부에서만 액세스할 수 있는 데이터 간의 연결을 용이하게 합니다.

게시 프로세스의 일부로 Tableau Cloud는 Bridge가 필요한지 여부를 자동으로 감지합니다. Bridge가 필요한 경우 게시 워크플로우가 위에 설명된 게시 프로세스와 다를 수 있습니다.

게시하는 데이터 원본 유형에 따라 다음 항목 중 하나를 참조하십시오.

- 추출 연결을 사용하는 데이터 원본을 게시하는 경우 Tableau Cloud 도움말에서 [Bridge 새로 고침 일정 설정](https://help.tableau.com/current/online/ko-kr/to_sync_schedule.htm)을 참조하십시오. 사설 클라우드 데이터베이스에 연결되는 데이터 원본을 게시하는 경우 [사설 클라우드 기반 데이터 원본에 대한 일정 설정](https://help.tableau.com/current/online/ko-kr/to_sync_schedule.htm#vpc)을 참조하십시오.
- 라이브 연결을 사용하는 데이터 원본을 게시하는 경우 Tableau Cloud 도움말에서 [라이브 연결을 사용하여 Bridge 데이터 원본 게시](https://help.tableau.com/current/online/ko-kr/to_bridge_livequery.htm)를 참조하십시오. 사설 클라우드 데이터베이스에 연결되는 데이터 원본을 게시하는 경우 [사설 클라우드 기반 데이터 원본 게시](https://help.tableau.com/current/online/ko-kr/to_bridge_livequery.htm#vpc)를 참조하여 Bridge가 데이터 새로 고침 작업에 사용되는지 확인하십시오.

## 웹 데이터 커넥터를 사용한 게시

웹 데이터 커넥터 데이터 원본을 게시하려면 새로 고침 일정을 설정할 수 있도록 먼저 서버로 웹 데이터 커넥터를 _가져와야 합니다_. 이 작업은 Tableau Server에서만 수행할 수 있습니다.

Tableau Bridge를 사용하여 Tableau Cloud에서 일부 웹 데이터 커넥터 데이터 원본을 새로 고칠 수 있습니다.

자세한 내용은 Tableau Server 도움말에서 [Tableau Server의 웹 데이터 커넥터](https://help.tableau.com/current/server/ko-kr/help.htm#datasource_wdc.htm#refreshing_extracts) 또는 Tableau Cloud 도움말에서 [Tableau Bridge와의 연결](https://help.tableau.com/current/online/ko-kr/help.htm#to_sync_local_data.htm)을 참조하십시오.

## 통합 문서에서 숨겨진 필드

게시된 데이터 원본에 연결되는 통합 문서는 게시된 데이터 원본의 숨겨진 필드 상태를 따릅니다.

- 숨겨진 필드가 있는 게시된 데이터 원본을 사용하는 새 통합 문서를 만드는 경우 해당 필드는 통합 문서에서 숨겨진 상태로 유지되며 계산, 집합, 그룹 및 기타 개체 생성 시 사용할 수 없습니다.
- 숨겨진 필드가 있는 게시된 데이터 원본을 사용하는 기존 통합 문서로 작업하는 경우 숨겨진 필드가 통합 문서에서 빨간색으로 표시되어 해당 필드와 해당 필드를 사용하는 뷰 및 계산이 유효하지 않다는 것을 알 수 있습니다.

다음 방법 중 하나로 이 문제를 해결할 수 있습니다.

- 데이터 원본에서 관련 필드를 표시(숨기기 취소)한 다음 데이터 원본을 다시 게시합니다.
- 관련 통합 문서를 업데이트하여 숨겨진 필드를 제외합니다.

자세한 내용은 [필드 숨기기 또는 숨기기 취소](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_dwfeatures.htm#HideUnhide)를 참조하십시오.

## 참고 항목

- [데이터를 최신으로 유지](https://help.tableau.com/current/online/ko-kr/help.htm#to_keep_data_fresh.htm)(Tableau Cloud)
- [데이터 원본](https://help.tableau.com/current/server/ko-kr/help.htm#datasource.htm)(Tableau Server)