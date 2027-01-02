---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce4e960ab458d3992f4c2fecc01a5d494ced012ed363b3f26276afd53bb22b34
title: Tableau 사이트에 통합 문서 업로드
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/upload.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/upload.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4e2519b8203d30bf559926691982eb66f9a67a65d1208c3053c27058ef84ae29
description: Upload workbooks directly to a Tableau Cloud or Tableau Server site.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 사이트에 통합 문서 업로드

Tableau Cloud 또는 Tableau Server 사이트에서 만나게 되는 대부분의 통합 문서는 Tableau Desktop을 사용하여 만들고 웹에 게시한 것이거나 웹에서 직접 만든 것입니다. Desktop을 사용할 수 없는 경우 Creator 및 Explorer(게시 가능) 사이트 역할이 있는 사용자는 Tableau Cloud 또는 Tableau Server 사이트에 직접 Tableau 통합 문서와 Tableau 패키지 통합 문서를 업로드할 수 있습니다.

## Tableau 사이트에 새 통합 문서 업로드

통합 문서를 업로드하려면:  

1. Tableau Cloud 또는 Tableau Server의 사이트에 로그인합니다.
2. 홈 또는 탐색 페이지에서 새로 만들기 > 통합 문서 업로드를 선택합니다.
    
    ![새 프로젝트, 통합 문서 또는 흐름을 만들거나 기존 통합 문서를 업로드하기 위한 옵션이 있는 메뉴입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/uploadworkbook.png)
3. 대화 상자가 열리면 다음 중 하나를 수행합니다.
    
    - 파일 선택을 선택하고 컴퓨터에서 .twb 또는 .twbx 파일을 선택합니다.
    - 대화 상자의 업로드 영역에 파일을 끌어 놓습니다.
    
    업로드하려는 파일은 50MB 이하여야 합니다.
    
    ![통합 문서를 업로드하기 위한 대화 상자입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/uploadworkbook_dialog.png)
4. 이름 필드에 통합 문서의 이름을 입력합니다. 기본적으로 통합 문서는 파일 이름을 유지합니다.
5. 통합 문서가 게시될 프로젝트를 선택하거나 통합 문서를 기본 프로젝트에 게시하려면 그대로 둡니다.
    
    **참고**: 프로젝트에 같은 이름의 통합 문서가 이미 포함되어 있는 경우 경고가 표시됩니다. 기존 통합 문서를 덮어쓰거나 이름 필드를 다른 이름으로 업데이트할 수 있습니다.
6. 선택적으로, 통합 문서 설명을 추가하거나 탭으로 시트 표시를 선택하여 탭 기반 탐색 기능을 제공합니다.
    
    시트 탭이 구성된 방식도 사용 권한에 영향을 미칩니다. 통합 문서가 시트를 탭으로 표시하는 경우 통합 문서 수준 사용 권한 규칙이 시트에 적용됩니다. 시트가 탭으로 표시되지 않는 경우 통합 문서 사용 권한 변경 사항이 개별 시트(뷰)에 적용되지 않습니다. 뷰 수준 사용 권한을 독립적으로 설정해야 합니다. 자세한 내용은 [사용 권한](https://help.tableau.com/current/server/ko-kr/permissions.htm) 항목의 [콘텐츠 사용 권한 설정](https://help.tableau.com/current/server/ko-kr/permissions.htm#set-permissions) 탭을 참조하십시오.
7. 업로드를 선택합니다.

통합 문서가 기존 통합 문서를 덮어쓰는 경우 덮어쓰기를 확인하거나 취소를 선택하여 이름을 바꿉니다.

9. 통합 문서가 성공적으로 업로드되면 통합 문서의 첫 번째 시트로 이동됩니다.

**참고**: 업로드는 통합 문서의 모든 시트를 게시합니다. 특정 시트만 게시하도록 제한하려면 Tableau Desktop을 사용하여 업로드합니다.

## 사용 권한 및 데이터 원본 연결

통합 문서를 업로드하려면 사이트 및 프로젝트에 게시할 수 있는 사용 권한이 있어야 합니다.

통합 문서에서 비밀번호가 필요한 내장된 데이터 원본이 사용되는 경우 통합 문서를 게시한 후 자격 증명을 내장할 수 있습니다.

통합 문서를 업로드하여 게시한 후 데이터 원본 연결을 편집하려면

- 편집할 통합 문서를 열고 데이터 원본 탭을 선택한 다음 연결 편집을 선택합니다.
- 데이터 원본 탭에서 동작 메뉴(...)를 선택하고 연결 편집을 선택합니다.