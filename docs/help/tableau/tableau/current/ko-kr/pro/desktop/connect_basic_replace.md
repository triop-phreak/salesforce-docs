---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a5bda510cfcf3cbcd9d6dce629ad56a9b655f7cde23a6ac82ec806e188c9d1ae
title: 데이터 원본 바꾸기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/connect_basic_replace.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/connect_basic_replace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3e846b591302206202dd812a3166497b437a96cebe63de1fe094df86272fbbb8
description: Replace a workbook's data source in Tableau Desktop by remapping fields to a new source.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 원본 바꾸기

**참고:** Tableau Cloud 또는 Tableau Server에서는 데이터 원본 바꾸기를 지원하지 않으며, Tableau Desktop에서 수행해야 합니다.

사용자는 다른 데이터 원본으로 통합 문서 또는 시트를 업데이트할 수 있습니다. 데이터 원본을 바꿔도 데이터 원본이 병합되거나 편집되지는 않습니다. 워크시트에 사용되는 필드가 새 데이터 원본의 해당 필드로 매핑되도록 리디렉션됩니다. _원래_ 데이터 원본에서 사용자가 만든 모든 필드는 새 데이터 원본으로 복사됩니다. 원래 데이터 원본에 포함되지 않은 필드는 이전 데이터 원본을 바꾸기 전에 수동으로 복사하여 _새_ 데이터 원본에 붙여 넣어야 합니다. 데이터 원본을 바꿔도 폴더 구조는 복사되지 않습니다.

두 데이터 원본은 동일하지 않아도 되며, 데이터 원본의 모든 차이점은 통합 문서의 시트와 뷰의 필드에 반영됩니다. 새 데이터 원본에 없거나 이름이 다른 모든 필드, 그룹, 집합 및 계산된 필드가 데이터 패널에서 제거됩니다. 필드 참조를 바꿔 잘못된 필드를 수정하는 방법에 대한 자세한 내용은 [데이터 원본 편집](https://help.tableau.com/current/pro/desktop/ko-kr/howto_connect.htm)을 참조하십시오.

### 데이터 원본 바꾸기

데이터 원본을 바꾸려면 다음 단계를 완료하십시오.

1. _원래_ 데이터 원본에 연결하는 통합 문서를 엽니다.
2. 데이터 > 새 데이터 원본을 선택한 다음 _새_ 데이터 원본에 연결합니다.
3. 데이터 원본 페이지에서 테이블을 캔버스로 끌어 놓아 데이터 원본을 설정합니다(자동으로 수행되지 않은 경우).
4. 시트 탭으로 이동하여 데이터 > 데이터 원본 바꾸기를 선택합니다.
    
    **참고:** 뷰에 필드가 적어도 하나는 있어야 데이터 원본 바꾸기 옵션을 사용할 수 있습니다.
    
    ![데이터 원본을 관리하는 옵션이 있는 드롭다운 메뉴입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/connect_basic_replace1.png)
5. 데이터 원본 바꾸기 대화 상자에서 현재 데이터 원본과 교체 데이터 원본을 선택합니다.
6. (선택 사항) **현재** 필드에서 현재 워크시트만 바꾸려면 확인란을 선택합니다.
7. 작업을 마쳤으면 확인을 선택합니다.

_원래_ 데이터 원본을 사용했던 모든 워크시트, 대시보드 및 사례가 _새_ 데이터 원본을 사용하도록 업데이트됩니다. 변경 내용을 취소하고 원래 데이터 원본으로 되돌리려면 툴바에서 실행 취소를 클릭할 수 있습니다.

**참고:** 두 데이터 원본이 모두 관계형 데이터 원본인 경우 또는 두 데이터 원본이 모두 큐브(다차원) 데이터 원본인 경우에만 데이터 원본을 다른 데이터 원본으로 바꿀 수 있습니다. Tableau의 큐브 데이터 원본은 Windows에서만 지원됩니다.

### 단일 시트의 데이터 원본 바꾸기

단일 시트의 데이터 원본을 바꾸려면 현재 워크시트만 바꾸기 확인란을 선택해야 합니다.

![](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/replace_datasource.png "현재 워크시트만 바꾸기 확인란이 선택된 데이터 원본 바꾸기 대화 상자")

## 게시된 데이터 원본

사용자가 통합 문서의 데이터 원본을 게시하면 Tableau Desktop의 현재 통합 문서가 게시된 데이터 원본에 자동으로 연결되고 로컬 데이터 원본은 닫힙니다. 데이터 원본 게시에 대한 자세한 내용은 [데이터 원본 게시](https://help.tableau.com/current/pro/desktop/ko-kr/publish_datasources.htm)를 참조하십시오.