---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bfd3647f545f085acc3efe38fcf431d55a62c6a1c03867c94def18d52acc5a0d
title: 통합 문서 게시
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/publish_workbooks_howto.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/publish_workbooks_howto.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 845cd3a92e6d5a57e965eeed0164744479421a16acd9b1207526e93509a0566d
description: Comprehensive steps and options for publishing a workbook to Tableau.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 통합 문서 게시를 위한 전체 단계

1. Tableau Desktop에서 게시하려는 통합 문서를 엽니다.
2. **서버** > **통합 문서 게시**를 선택합니다.
    
    통합 문서 게시 옵션이 서버 메뉴에 표시되지 않는 경우 워크시트 또는 대시보드 탭(데이터 원본 탭이 아님)이 활성 상태인지 확인합니다.
    
    필요한 경우 서버에 로그인합니다. Tableau Cloud의 경우 **https://online.tableau.com**을 입력합니다. 자세한 내용은 [Tableau Desktop에서 Tableau Server 또는 Tableau Cloud에 로그인](https://help.tableau.com/current/pro/desktop/ko-kr/sign_in_server.htm)을 참조하십시오.
3. 통합 문서 게시 대화 상자에서 프로젝트를 선택하고 통합 문서 이름을 입력한 다음 검색 태그를 추가합니다.
    
    태그를 사용하면 사용자가 서버를 탐색할 때 관련 통합 문서를 찾는 데 도움이 됩니다. 쉼표 또는 공백을 사용하여 태그를 구분합니다. 공백을 포함하는 태그를 추가하려면 태그를 따옴표로 묶습니다.
    
    ![](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/publish-add-tags.png)
4. 사용 권한에는 기본 프로젝트 설정을 사용합니다.
    
    일반적으로 서버의 사용 권한은 사이트 관리자가 관리합니다. 통합 문서가 예외라고 생각되면 관리자와 상의하여 최선의 조치를 결정해야 합니다. [데이터 원본 또는 통합 문서를 게시할 때 사용 권한 설정](https://help.tableau.com/current/pro/desktop/ko-kr/publish_workbooks_permissions_add.htm#permissions)을 참조하십시오.
5. 데이터 원본에서 데이터가 통합 문서에 내장되는지, 아니면 별도로 게시되는지를 변경하거나 사용자가 데이터 원본에 인증하는 방법을 변경하려면 편집을 선택합니다.
    
    - 추출을 게시할 때 새로 고침 일정을 설정하려면 암호 내장 또는 새로 고침 액세스 허용을 선택해야 합니다.
    - 통합 문서가 Tableau 데이터 원본에 연결하는 경우 암호를 내장하는 것이 좋습니다. 그렇지 않고 사용자에게 메시지를 표시하도록 선택한 경우 데이터 원본에 대한 추가 사용 권한이 필요합니다.
    
    자세한 내용은 [게시된 데이터 액세스를 위한 자격 증명 설정](https://help.tableau.com/current/pro/desktop/ko-kr/publishing_sharing_authentication.htm)을 참조하십시오.
6. 이 통합 문서에 사용할 수 있는 [다양한 게시 옵션](#variable-options)을 구성합니다.
7. 게시를 클릭합니다.
8. (선택 사항) 게시한 각 추출에 대한 새로 고침 일정을 설정합니다.
    
    게시 작업 흐름에 따라 이러한 단계를 완료하십시오. Tableau Cloud에 게시하는 일부 데이터 유형의 경우 게시 프로세스 중에 Tableau Bridge가 사용자 컴퓨터에서 시작됩니다.
    
    자세한 내용은 [통합 문서를 게시할 때 추출 새로 고침 예약](https://help.tableau.com/current/pro/desktop/ko-kr/publish_workbooks_schedules.htm)을 참조하십시오.

## 다양한 게시 옵션

다음 옵션은 통합 문서에 적절한 경우 표시됩니다.

### 시트 표시 또는 숨기기

기본적으로 Tableau Desktop에서는 다중 시트 통합 문서의 모든 시트가 게시됩니다. 통합 문서 게시 대화 상자의 시트 섹션에서 포함할 시트를 지정할 수 있습니다. 시트 숨기기 기능은 대시보드 또는 스토리를 만드는 데 사용된 워크시트를 표시하지 않고 대시보드 또는 스토리를 게시하려는 경우에 유용합니다.

**중요:** 시트 숨기기는 보안 수단이 아닙니다. 통합 문서 다운로드/복사본 저장 기능이 있는 모든 사용자가 숨겨진 시트에 액세스할 수 있습니다. 다른 편집 사용 권한도 숨겨진 시트에 대한 액세스를 허용할 수 있습니다. 자세한 내용은 Tableau Server 도움말에서 [콘텐츠 액세스 및 소유권](https://help.tableau.com/current/server/ko-kr/permissions.htm)을 참조하십시오.

### 탭으로 시트 표시

여러 시트를 표시하도록 선택한 경우 해당 시트의 탐색 방법을 지정할 수 있습니다.

- 탭 기반 탐색을 제공하려면 탭으로 시트 표시 확인란을 선택합니다.
    
    ![](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/pubilsh_sheets_as_tabs.png)
- 한 번에 하나의 뷰만 열 수 있도록 하려면 확인란을 선택 취소합니다.

시트 탭이 구성된 방식도 사용 권한에 영향을 미칩니다. 통합 문서가 시트를 탭으로 표시하는 경우 통합 문서 수준 사용 권한 규칙이 시트에 적용됩니다. 시트가 탭으로 표시되지 않는 경우 통합 문서 사용 권한 변경 사항이 개별 시트(뷰)에 적용되지 않습니다. 뷰 수준 사용 권한을 독립적으로 설정해야 합니다. 자세한 내용은 [사용 권한](https://help.tableau.com/current/server/ko-kr/permissions.htm) 항목에서 [콘텐츠 사용 권한 설정](https://help.tableau.com/current/server/ko-kr/permissions.htm#set-permissions) 탭을 참조하십시오.

### 선택 내용 표시

다른 사용자가 통합 문서를 열 때 뷰의 특정 부분을 하이라이트하려면 '선택 내용 표시'를 사용합니다. 게시 프로세스를 시작하기 전에 Tableau Desktop에서 선택을 완료하십시오.

### 외부 파일 포함

일반적으로 뷰에 서버에서 사용할 수 없는 정보가 포함된 경우 게시하는 동안 외부 파일 포함을 사용할 수 있습니다. 이 옵션을 사용하면 로컬 플랫 파일을 포함할 수 있습니다. 외부 파일 포함을 선택하면 Tableau가 통합 문서 내에 로컬 파일(예: Excel, CSV)의 복사본을 패키지로 만듭니다. 이렇게 하면 다른 사용자가 데이터를 볼 수 있지만 정적 스냅샷이 만들어집니다.

외부 파일 포함 옵션을 사용할 수 있는지 여부는 Tableau Server 또는 Tableau Cloud 중 어디에 게시하는지에 따라 달라집니다.

**Tableau Server의 경우**

매핑된 드라이브의 데이터 또는 이미지를 참조하는 콘텐츠를 게시하는 경우 게시할 때 외부 파일 포함을 선택할 수 있습니다. 또한 통합 문서가 데이터의 UNC 경로를 참조하도록 연결 정보를 변경할 수 있습니다. 예를 들어 **D:\\datasource.xls**를 **\\\\filesrv\\datasource.xls**로 변경할 수 있습니다.

**Tableau Cloud의 경우**

온프레미스 데이터(예: Excel 또는 텍스트), 사설망 데이터(예: Excel 파일 및 SQL Server 데이터) 등 Tableau Cloud가 직접 연결할 수 없는 데이터에 연결된 통합 문서를 게시할 수 있습니다. 데이터 원본의 연결이 Tableau Bridge에서 지원되는지 확인합니다. 자세한 내용은 [지원되는 커넥터](https://help.tableau.com/current/online/ko-kr/to_sync_local_data.htm#supported-connectors)를 참조하십시오.

다음 작업 중 하나를 수행합니다.

- 모든 커넥터가 Tableau Bridge에서 지원되는 경우 **외부 파일 포함** 확인란을 무시할 수 있지만 데이터를 최신으로 유지하려면 Bridge를 사용해야 합니다. 자세한 내용은 [Tableau Bridge를 사용하여 Tableau Cloud 데이터를 최신 상태로 유지](https://help.tableau.com/current/online/ko-kr/qs_refresh_local_data.htm)를 참조하십시오.
- 데이터 원본의 연결 중 하나가 Tableau Bridge에서 지원되지 않는 경우 **외부 파일 포함** 확인란을 선택할 수 있습니다. 그러면 Tableau Cloud에서 직접 연결할 수 있는 데이터를 새로 고칠 수 있습니다. 파일 기반 데이터는 새로 고칠 수 없으며, 이 경우 해당 데이터는 정적인 상태로 유지됩니다.
- 플랫 파일(Excel, .csv, .txt)의 경우 외부 파일 포함 선택을 건너뛸 수 있습니다. 섀도 추출이 생성되고 뷰가 제대로 표시되어야 합니다.   
    또한 데이터 원본을 통합 문서에 내장하는 것이 아닌 독립적으로 게시하는 경우 외부 파일 포함 확인란을 선택해도 파일이 서버에 저장되지 않습니다. 게시된 데이터 원본을 업데이트된 상태로 유지하려면 Tableau Bridge를 사용해야 하며 파일이 연결 가능한 네트워크 위치(UNC 경로)에서 호스팅되어야 합니다.

### 기기 레이아웃 미리 보기

휴대기기에서 디자인이 어떻게 나타나는지 확인하려면 게시가 완료된 후 브라우저에서 기기 레이아웃 미리 보기를 클릭합니다. 그런 다음 비주얼리제이션 위에서 기기 유형을 선택하고 오른쪽 메뉴에서 특정 대시보드를 선택합니다.

기기 미리 보기가 마음에 들지 않으면 Tableau Desktop에서 통합 문서를 열고 [기기 레이아웃을 조정](https://help.tableau.com/current/pro/desktop/ko-kr/dashboards_dsd_create.htm)한 후 다시 게시합니다.

![데스크톱, 태블릿, 휴대폰에 대한 탭으로 기기 레이아웃을 미리 볼 수 있습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/dashboard_dsd_web_preview.png)

### 사용자 필터가 포함된 통합 문서의 축소판 생성 방법 선택

서버에서 사용자는 축소판 뷰로 Tableau 콘텐츠를 탐색할 수 있습니다. 이러한 축소판 이미지는 통합 문서 시트를 기반으로 합니다. 통합 문서에 사용자 필터가 포함되는 경우 축소판을 만들 때 사용할 사용자 필터를 지정할 수 있습니다. 예를 들어 축소판에 매출 예측의 모든 지역을 표시하려면 모든 지역을 볼 수 있는 사용자를 기반으로 축소판을 생성할 수 있습니다.

다음과 같은 경우 뷰 축소판 대신 일반적인 이미지가 표시됩니다.

- 선택한 사용자에게 데이터를 볼 수 있는 사용 권한이 없습니다.
- 데이터 원본 필터, 사용자 계산, 가장 또는 다른 사용자 참조를 사용하는 Tableau Server 데이터 원본에서 데이터를 가져옵니다.

![커서를 사용자별 뷰 단추 위에 마우스오버하면 더 자세한 내용이 담긴 축소판이 표시됩니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/thumbnails2.png)

사용자 필터에 대한 자세한 내용은 [데이터 행 수준에서 액세스 제한](https://help.tableau.com/current/pro/desktop/ko-kr/publish_userfilters.htm)을 참조하십시오.