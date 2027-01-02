---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 752394a739d4d3b0faf37d06e40ab9a3c262e9aa8f932429188955cc91eb95bd
title: Google Workspace에서 Tableau 콘텐츠 액세스
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/gworkspace_explore.md
canonical_url: https://help.tableau.com/current/online/ko-kr/gworkspace_explore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 63ca512e2d7ee73053b78c1e1a710a0142a02016c19022509225446c08823b63
description: Access Tableau content in Google Workspace using the Tableau add-on.
products:
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Google Workspace에서 Tableau 콘텐츠 액세스

Google Workspace용 Tableau 부가기능을 사용하면 Google 문서, Google Slides 및 Google 스프레드시트 내에서 Tableau 콘텐츠에 안전하게 액세스할 수 있습니다. Tableau 뷰와 Pulse 메트릭을 문서와 프레젠테이션에 이미지로 내장하고, Tableau Cloud에서 Google 스프레드시트로 라이브 데이터를 가져오고, 분석을 위해 Google 스프레드시트에서 Tableau Cloud로 데이터를 내보낼 수 있습니다.

Google Workspace에서 Tableau 부가기능을 사용하려면 Google Workspace 관리자가 Tableau 부가기능을 허용 목록에 추가해야 합니다. 관리자가 Tableau 부가기능을 설치하는 방법에 대한 자세한 내용은 [Google Workspace용 Tableau 부가기능 설정](https://help.tableau.com/current/online/ko-kr/gworkspace_set_up.htm)을 참조하십시오.

## 최소 요구 사항

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">기능</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Cloud</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Tableau Server 최소 버전</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Google 문서 및 Slides에 Tableau 이미지 내장</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">지원</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2023.1 이상</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Google 스프레드시트에서 사용자 지정 뷰 사용</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">지원</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2024.3 이상(REST API 3.24)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Google 스프레드시트로 데이터 가져오기</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">지원</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2026.1 이상 가져오기 단추는 Tableau Cloud 또는 Tableau Server 버전 2026.1 이상과 연결이 설정된 경우에만 나타납니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Google 스프레드시트에서 Tableau Cloud에 게시</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">지원</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Tableau Server에서 지원하지 않음.</td></tr></tbody></table>

**Tableau Server 버전 요구 사항**: Tableau 부가기능의 주 기능을 사용하려면 Tableau Server 2024.3 이상이 필요합니다.

**Google 스프레드시트의 다음 일부 기능은 버전 종속성이 더 높습니다.**

**데이터 가져오기**: 이 기능은 VDS API를 사용하며 Tableau Server 2026.1 이상과만 호환됩니다.

**Tableau Cloud에 게시**: 이 기능에는 Tableau의 탐색 API가 필요하며, 이는 Tableau Cloud에서만 사용할 수 있고 Tableau Server에서는 지원되지 않습니다.

## Google 문서 및 Google Slides에서 Tableau 부가기능 사용

Tableau 부가기능을 사용하여 Tableau 뷰 및 Pulse 메트릭을 이미지 스냅샷으로 Google 문서 및 Google Slides에 직접 내장할 수 있습니다. 직접 URL을 사용하거나 Tableau 사이트를 탐색하여 자산의 위치를 지정할 수 있습니다. 기초 데이터가 업데이트되면 이러한 이미지를 최신 이미지로 새로 고칠 수 있습니다.

### Tableau 이미지 삽입

1. Google 문서 또는 Google Slides를 열고 오른쪽 패널에서 Tableau 아이콘을 클릭합니다.
2. 드롭다운 메뉴에서 Tableau 사이트를 선택합니다.
3. 다음 방법 중 하나를 사용하여 내장하려는 Tableau 콘텐츠를 찾습니다.
    
    - URL: Pulse 메트릭 또는 Tableau 뷰에 대한 직접 링크를 입력하여 부가기능 내에서 미리 보기를 생성합니다.
    - 뷰 검색: 뷰 이름을 입력하여 사이트를 검색하고 미리 보기로 적합한 결과를 선택합니다.
    - Pulse 메트릭 검색: 특정 Pulse 메트릭을 조회하여 내장하기 전에 현재 추세선을 미리 봅니다.
4. 내용을 미리 본 다음 이미지를 삽입할 프레젠테이션 또는 문서 탭을 선택합니다.
5. 삽입을 선택합니다. 이미지가 문서에 추가됩니다.  
      
    ![Tableau 이미지를 내장하기 위한 Google Workspace의 Tableau 부가기능입니다.](/tableau/current/ko-kr/online/ko-kr/Img/gworkspace_embedimages.png)

### Tableau 이미지 새로 고침

Tableau에서 내장된 이미지는 정적 스냅샷입니다. 기초 원본이 변경될 때 최신 데이터를 나타내도록 이러한 이미지를 새로 고칠 수 있습니다.

1. 파일의 모든 Tableau 이미지를 새로 고치려면 '전체'를 선택합니다.
2. 특정 이미지만 새로 고치려면 '일부'를 선택합니다.
3. 업데이트하려는 이미지 옆의 확인란을 선택하고 '새로 고침'을 클릭합니다.

Tableau 부가기능은 감사 추적을 제공하기 위해 모든 새로 고침의 결과를 파일에 댓글로 기록합니다. 이 추적은 새로 고침을 시작한 사용자, 새로 고침이 발생한 시기 및 각 이미지의 상태를 파악합니다. 이미지가 제대로 업데이트되지 않으면 문제 해결 섹션에서 일반적인 문제에 대한 해결책을 참조하십시오.

### 스마트칩 및 PreviewLinks 보기(Tableau Cloud만 해당)

Tableau 뷰 또는 Pulse 메트릭에 연결되는 URL을 Google 문서 또는 Google Slides에 붙여 넣으면 뷰 또는 메트릭에 대한 축소판 이미지와 메타데이터가 포함된 미리 보기로 자동 확장됩니다.

Google 문서에서 URL은 스마트칩 형태로 표시되며, 마우스오버하면 자세한 내용을 확인할 수 있는 대화형 인라인 미리 보기가 나타납니다.

Google Slides에서 URL은 PreviewLinks로 표시됩니다. Slides에서 URL을 제목으로 바꾸라는 메시지가 표시됩니다. 이 바꾸기 작업을 일회성이므로 나중에 뷰 제목이나 메트릭 값이 변경되어도 링크 제목은 자동으로 업데이트되지 않습니다.

## Google 스프레드시트에서 Tableau 부가기능 사용

Google 스프레드시트와의 통합은 양방향 데이터 흐름을 지원합니다. 이 통합을 통해 Tableau 뷰 또는 게시된 데이터 원본의 정보를 스프레드시트로 가져오고 Google 스프레드시트 데이터를 다시 Tableau Cloud에 게시할 수도 있습니다.  
  
![Google 스프레드시트의 Tableau 부가기능 확장 프로그램을 사용하여 데이터를 가져오고 내보낼 수 있습니다.](/tableau/current/ko-kr/online/ko-kr/Img/gworkspace_import.png)

### Tableau에서 데이터 가져오기

Tableau의 게시된 데이터 원본이나 특정 워크시트 또는 뷰에서 데이터를 가져올 수 있습니다. 어떤 것을 선택하느냐에 따라 환경이 달라집니다. 게시된 데이터 원본은 필드 선택 및 집계 제어 기능을 갖춘 전체 쿼리 빌더를 제공하며, 워크시트 및 뷰는 추가 필터링 없이 데이터를 있는 그대로 가져옵니다.

1. Google 스프레드시트를 열고 오른쪽 패널에서 Tableau 아이콘을 클릭합니다.
2. 드롭다운 메뉴에서 Tableau 사이트를 선택합니다.
3. 데이터 원본 유형을 선택합니다.

#### 워크시트 또는 뷰에서 가져오기

1. 이름으로 뷰를 검색하거나 Tableau URL을 URL 필드에 직접 붙여 넣습니다.
2. 결과를 선택하여 데이터를 미리 봅니다.
3. 가져올 행을 지정합니다.

가져오기는 5백만 개의 셀로 제한됩니다. 선택한 데이터 양이 이 제한을 초과하면 데이터가 5백만 셀에서 잘립니다.  
  
![Google Workspace용 Tableau 부가기능 확장 프로그램의 가져올 행 드롭다운 메뉴입니다.](/tableau/current/ko-kr/online/ko-kr/Img/gworkspace_rowstoimport.png)  

1. 가져올 행 아래의 드롭다운 화살표를 선택하고 가져올 행을 지정합니다.
    
    - 용량에 자동 맞춤: 5백만 개의 셀 제한에 도달할 때까지 행을 가져옵니다.
    - 처음 N개 행: '행 수' 필드에 입력한 숫자에 따라 지정된 행 수만큼 데이터를 앞에서부터 가져옵니다.
    - 마지막 N개 행: '행 수' 필드에 입력한 숫자에 따라 지정된 행 수만큼 데이터를 뒤에서부터 가져옵니다.
2. Tableau에서 데이터 가져오기를 선택합니다. 해당 시트의 전체 데이터가 스프레드시트에 표로 작성됩니다. 워크시트 및 뷰 가져오기에는 필드 선택 및 집계를 사용할 수 없습니다.

**참고:** 대시보드를 선택하면 첫 번째 시트만 가져올 수 있습니다. 대시보드 내에서 특정 시트를 가져오려면 대시보드를 선택하는 대신 해당 워크시트로 직접 이동해야 합니다.

#### 게시된 데이터 원본에서 가져오기

1. 가져오려는 게시된 데이터 원본에 'GoogleSheets' 태그가 지정되어 있는지 확인합니다. 이 태그가 있는 데이터 원본만 드롭다운 목록에 나타납니다.  
    데이터 원본에 태그를 지정하는 방법에 대한 자세한 내용은 [태그 사용](https://help.tableau.com/current/pro/desktop/ko-kr/tags.htm)을 참조하십시오.
2. 드롭다운 화살표를 선택하여 가져올 수 있는 데이터 원본을 확인합니다.  
      
    ![Google Workspace용 Tableau 부가기능의 'Tableau 데이터 원본에서 가져오기' 드롭다운입니다.](/tableau/current/ko-kr/online/ko-kr/Img/gworkspace_importdatasource.png)
3. 가져올 데이터 원본을 선택하고 새 쿼리 작성을 선택합니다.
4. 필드 선택기를 사용하여 가져오려는 필드를 선택합니다.
5. 모두 선택 또는 선택 안 함을 사용하여 선택 항목을 빠르게 관리할 수 있습니다.
6. 집계되지 않은 행 수준 데이터가 필요한 경우 데이터 집계 해제를 선택합니다. (선택 사항).  
    
    **참고**: 대규모 데이터 원본의 경우 집계 해제 작업에 시간이 오래 걸리거나 시간 초과가 발생할 수 있습니다. 집계가 적용된 후에는 필드 수준 집계 해제를 더 이상 사용할 수 없습니다.
7. 필드 특성 및 집계를 수정합니다(선택 사항).
8. 가져오기 구성을 선택합니다.
9. 가져오기 미리 보기를 검토한 다음 Tableau에서 데이터 가져오기를 선택합니다.

**참고:** 현재 필드 수가 많은 게시된 데이터 원본에서 데이터를 가져올 때 '목록은 Google 부가기능 카드 제한에 맞게 잘렸습니다.' 경고가 표시될 수 있습니다. Google Workspace 패널은 한 번에 제한된 수의 항목만 표시할 수 있습니다. 데이터 원본에 많은 수의 차원과 측정값(일반적으로 50개 이상)이 포함된 경우 전체 목록이 표시되지 않습니다. 이 문제를 해결하려면 Google 스프레드시트 가져오기에 필요한 필드만 포함하는 더 작은 버전의 게시된 데이터 원본을 만드십시오.

#### URL에서 가져오기

1. 검색 상자에 Tableau URL을 붙여 넣고 검색을 선택합니다.
2. 내용을 미리 본 다음 Tableau에서 데이터 가져오기를 선택합니다.
3. 확인을 선택합니다.

### Tableau 데이터 새로 고침

1. Tableau 부가기능 메뉴에서 데이터 업데이트를 선택합니다.
2. 새로 고치려는 항목의 확인란을 선택합니다.
3. 새로 고침 동작을 선택합니다. 선택에 따라 새로 고친 데이터를 새 시트에 삽입하거나 기존 데이터를 덮어쓸 수 있습니다.  
      
    ![Google Workspace용 Tableau 부가기능의 데이터 새로 고침 옵션입니다.](/tableau/current/ko-kr/online/ko-kr/Img/gworkspace_datarefresh.png)
4. 데이터 새로 고침을 선택합니다.

Tableau 부가기능은 감사 추적을 제공하기 위해 모든 새로 고침의 결과를 파일에 댓글로 기록합니다. 이 추적은 새로 고침을 시작한 사용자, 새로 고침이 발생한 시기 및 각 새로 고침의 상태를 파악합니다. 데이터가 제대로 업데이트되지 않으면 문제 해결 섹션에서 일반적인 문제에 대한 해결책을 참조하십시오.

### 데이터 가져오기 구성

가져오기는 5백만 개의 셀로 제한됩니다. 선택한 데이터 양이 이 제한을 초과하면 데이터가 5백만 셀에서 잘립니다.

대규모 데이터 집합으로 작업하는 경우 제한을 초과하지 않으려면 다음과 같은 접근 방식을 사용하는 것이 좋습니다.

- 데이터 원본 수준에서 필터를 적용하여 가져오기 전에 Tableau에서 데이터를 필터링하면 행 수를 줄일 수 있습니다.
- 쿼리 편집기에서 더 적은 수의 필드를 선택합니다.
- 행 수준 데이터 대신 집계를 사용하여 셀 수를 줄입니다.

#### 데이터 집계

기본적으로 Tableau 부가기능은 필드 선택기의 선택 항목을 기반으로 측정값 필드(예: SUM 또는 AVG)에 집계를 적용합니다. 행 수준 데이터가 필요한 경우 필드 선택을 마치기 전에 집계 해제를 선택합니다.

#### 데이터를 청크 단위로 새로 고침

Tableau 부가기능은 상당한 양의 데이터를 처리할 수 있도록 하나의 대규모 요청이 아닌 증분 세그먼트를 통해 데이터를 새로 고치도록 설계되었습니다. 이 청크 처리 방법은 API 시간 초과를 방지하고 대용량 데이터 집합의 안정적인 전송을 보장합니다. 워크시트 댓글에 표시된 표시기를 통해 이 작업의 진행률을 모니터링할 수 있습니다.

**참고**: 개별 쿼리에는 Google의 시간 초과 제한이 적용됩니다. 쿼리 실행에 30초 넘게 걸리는 경우 알림이 표시되고 프로세스는 백그라운드에서 계속 진행됩니다.

### Tableau Cloud로 Google 스프레드시트 데이터 내보내기

Google 스프레드시트의 데이터를 Tableau Cloud 사이트에 게시할 수 있습니다. Tableau 부가기능은 Tableau의 탐색 API를 사용하여 스프레드시트 데이터가 미리 로드된 Tableau Cloud 웹 작성 세션을 엽니다.

1. Google 스프레드시트를 열고 오른쪽 패널에서 Tableau 부가기능을 선택합니다.
2. 드롭다운 메뉴에서 Tableau Cloud 사이트를 선택합니다.
3. 데이터 내보내기를 선택하고 게시할 시트를 선택합니다.
4. Tableau Cloud로 내보내기를 선택합니다.  
      
    ![Google Workspace에 있는 Tableau 부가기능의 데이터 내보내기 대화 상자입니다.](/tableau/current/ko-kr/online/ko-kr/Img/gworkspace_export.png)

Tableau 웹 작성 환경이 시작되고, Google 스프레드시트 데이터가 Tableau의 게시된 데이터 원본으로 사용됩니다.

1. 게시를 선택하여 데이터 원본을 Tableau Cloud 사이트로 내보냅니다.

참고: 피벗 테이블, 병합된 셀 및 Google 스프레드시트의 이미지는 Tableau Cloud와 호환되지 않습니다. 시트에 호환되지 않는 콘텐츠가 포함된 경우 콘텐츠를 제거해야 내보낼 수 있습니다.

### Tableau 콘텐츠 공유

Tableau 콘텐츠가 포함된 Google 문서, 프레젠테이션 또는 스프레드시트를 공유하면 Tableau 이미지 또는 데이터가 다른 모든 콘텐츠와 마찬가지로 문서의 일부로 공유됩니다. 그러나 Tableau 사용 권한은 문서와 함께 공유되지 않습니다. Tableau 이미지를 새로 고치거나 데이터를 다시 가져오려는 각 사용자에게 관련 데이터 원본 또는 뷰에 대한 적절한 사용 권한이 있어야 합니다.

문서 및 Slides의 새로 고침 작업은 문서의 댓글로 기록됩니다. 각 새로 고침 댓글에는 댓글을 트리거한 사용자, 타임스탬프 및 각 이미지 새로 고침의 상태가 기록됩니다. 이는 감사 추적용으로 제공되며, 데이터가 마지막으로 업데이트된 시간과 사용자를 파악하는 데 유용합니다.

## 데이터 연결 문제 해결

일부 데이터가 보이지 않음

일부 데이터가 보이지 않는 경우 쿼리가 셀 제한인 5백만 개를 초과했을 수 있습니다. 전체 데이터 집합을 가져오려면 다음 방법을 사용하여 가져오는 데이터의 양을 줄이십시오.

- Tableau 필터를 적용하여 가져온 데이터 양을 제한합니다.
- 가져오려고 선택한 필드 수를 줄입니다.
- 가져오기 프로세스를 시작하기 전에 집계를 사용하여 정보를 축소합니다.

가져오기에 시간이 오래 걸리거나 중단된 것 같음

대규모 데이터는 청크 단위로 가져오기 때문에 대규모 데이터 집합의 경우 시간이 걸릴 수 있습니다. 새로 고침이 백그라운드에서 실행되는 경우 파일의 댓글 섹션에서 새로 고침 상태를 추적할 수 있습니다.

데이터를 새로 고칠 수 없음

공유된 Tableau 콘텐츠를 새로 고치려는 경우 Tableau의 데이터에 액세스할 수 있는 적절한 사용 권한이 있는지 확인하십시오. Google 문서의 공유 여부와 관계없이 기초가 되는 Tableau 데이터 사용 권한이 항상 적용됩니다.

Tableau 부가기능에서 게시된 데이터 원본을 찾을 수 없음

게시된 데이터 원본은 Tableau에서 'GoogleSheets' 태그가 지정되어야 부가기능의 데이터 원본 목록에 표시됩니다.

대시보드를 연결할 때 데이터 시트 하나만 표시됨

앱은 대시보드 내의 첫 번째 데이터 시트의 데이터만 검색할 수 있습니다. 대시보드 내의 특정 시트에서 데이터를 가져오려면 통합 문서 내의 해당 워크시트로 이동한 다음 해당 시트에서 데이터를 가져오는 것이 좋습니다.

내 사용자 지정 뷰를 찾을 수 없음

사용자 지정 뷰에 액세스하려면 URL에서 가져오기 기능을 선택해야 합니다.

스마트칩 또는 PreviewLinks를 볼 수 없음

스마트칩(Google 문서) 및 PreviewLinks(Google Slides)는 Tableau Cloud에서만 사용할 수 있습니다. Tableau Server에서는 지원되지 않으며, 이는 전역 URL 허용 목록이 필요한 Google Workspace 플랫폼 제한 때문입니다. Tableau Cloud를 사용하는데 여전히 스마트 콘텐츠가 표시되지 않는 경우 지원되는 Tableau URL을 붙여 넣었는지 확인하십시오.

필드의 집계를 수정할 수 없음

집계 해제 단추를 선택하면 가져오기가 행 세부 수준에서 렌더링됩니다. 행 수준 데이터를 집계하려면 먼저 '집계 해제' 단추를 선택 취소한 후 필드 선택을 마치고 가져오기를 실행해야 합니다.

Google 스프레드시트 데이터를 게시할 수 없음

Google 스프레드시트에서 Tableau로 데이터를 게시하는 기능은 Tableau Cloud에서만 사용할 수 있습니다. Tableau Server에서는 이 기능을 사용할 수 없습니다.

Tableau 사용자 지정 뷰를 가져올 수 없음

사용자 지정 뷰를 지원하려면 Tableau Server REST API 버전 3.23 이상이 필요합니다.

게시된 데이터 원본에 필드가 누락됨.

현재, 필드 수가 많은 게시된 데이터 원본에서 데이터를 가져오면 Google 부가기능 카드 제한에 맞게 데이터가 잘릴 수 있습니다. Google Workspace 패널은 한 번에 제한된 수의 항목만 표시할 수 있습니다. 데이터 원본에 많은 수의 차원과 측정값(일반적으로 50개 이상)이 포함된 경우 전체 목록이 표시되지 않습니다.

이 문제를 해결하려면 Google 스프레드시트 가져오기에 필요한 필드만 포함하는 더 작은 버전의 게시된 데이터 원본을 만드십시오.

내 Google 스프레드시트 중 하나를 내보낼 수 없음

피벗 테이블, 병합된 셀 및 Google 스프레드시트의 이미지는 Tableau Cloud와 호환되지 않습니다. 시트에 호환되지 않는 콘텐츠가 포함된 경우, 내보내기 대화 상자에서 회색으로 표시되고 시트는 내보낼 수 없습니다. Google 스프레드시트에서 피벗 테이블, 병합된 셀 또는 이미지를 제거하고 다시 시도하십시오.