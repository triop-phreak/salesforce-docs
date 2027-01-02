---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f6bc08bb5336646689bbe30ca2e3587a7cdc9af03bf6bbb650aace418df36045
title: Tableau 파일 유형 및 폴더
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/environ_filesandfolders.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/environ_filesandfolders.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5c9510ffbb6f6b67d0b1999ba550892dde516e357b688c453be272eb70f61e4
description: Understand Tableau file types-workbooks, extracts, and bookmarks-and change the repository location.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 파일 유형 및 폴더

통합 문서, 책갈피, 패키지 데이터 파일, 데이터 추출, 데이터 연결 파일 등 다양한 Tableau 특정 파일 유형을 사용하여 작업을 저장할 수 있습니다.아래에서는 각 파일 유형에 대해 설명합니다.관련된 자세한 정보는 [작업 내용 저장](https://help.tableau.com/current/pro/desktop/ko-kr/save_savework.htm)을 참조하십시오.

- 통합 문서(.twb) - Tableau 통합 문서 파일의 파일 확장명은 .twb입니다.통합 문서에는 하나 이상의 워크시트와 0개 이상의 대시보드 및 스토리가 포함됩니다.
- 책갈피(.tbm) - Tableau 책갈피의 파일 확장명은 .tbm입니다.책갈피는 단일 워크시트를 포함하며 작업을 빠르게 공유하는 편리한 방법입니다.자세한 내용은 [책갈피 저장](https://help.tableau.com/current/pro/desktop/ko-kr/save_savework.htm#Bookmark)을 참조하십시오.
- 패키지 통합 문서(.twbx) - Tableau 패키지 통합 문서의 파일 확장명은 .twbx입니다.패키지 통합 문서는 지원되는 로컬 파일 데이터 및 배경 이미지와 함께 통합 문서를 포함하는 단일 zip 파일입니다.이 형식은 원본 데이터 액세스 권한이 없는 다른 사람들과 공유하기 위해 작업을 패키지하는 최상의 방법입니다.자세한 내용은 [패키지 통합 문서](https://help.tableau.com/current/pro/desktop/ko-kr/save_savework_packagedworkbooks.htm)를 참조하십시오.
- 추출(.hyper) – Tableau 추출 파일의 확장명은 .hyper입니다.추출 파일은 다른 사용자와 데이터를 공유하는 경우, 오프라인으로 작업해야 하는 경우 및 성능 향상을 위해 사용할 수 있는 하위 집합 또는 전체 데이터의 로컬 복사본입니다.자세한 내용은 [데이터 추출](https://help.tableau.com/current/pro/desktop/ko-kr/extracting_data.htm)을 참조하십시오.
- 데이터 원본(.tds) - Tableau 데이터 원본 파일의 파일 확장명은 .tds입니다.데이터 원본 파일은 자주 사용하는 원본 데이터에 빠르게 연결하기 위한 바로 가기입니다.데이터 원본 파일은 실제 데이터가 아니라 실제 데이터에 연결하는 데 필요한 정보와 기본 속성 변경, 계산된 필드 만들기, 그룹 추가 등 실제 데이터를 기반으로 수행한 모든 수정 내용을 포함합니다.자세한 내용은 [데이터 원본 저장](https://help.tableau.com/current/pro/desktop/ko-kr/export_connection.htm)를 참조하십시오.
- 패키지 데이터 원본(.tdsx) - Tableau 패키지 데이터 원본 파일의 파일 확장명은 .tdsx입니다.패키지 데이터 원본은 위에서 설명한 데이터 원본 파일(.tds)뿐만 아니라 추출 파일(.hyper), 텍스트 파일, Excel 파일, Access 파일 및 로컬 큐브 파일과 같은 모든 로컬 파일 데이터도 포함하는 zip 파일입니다.이 형식을 사용하면 컴퓨터에 로컬로 저장된 원래 데이터에 액세스할 수 없는 다른 사람과 공유할 수 있는 단일 파일을 만들 수 있습니다.자세한 내용은 [데이터 원본 저장](https://help.tableau.com/current/pro/desktop/ko-kr/export_connection.htm)를 참조하십시오.

Tableau를 설치할 때 내 문서 폴더에 자동으로 만들어지는 내 Tableau 리포지토리 디렉터리의 관련 폴더에 이러한 파일을 저장할 수 있습니다.작업 파일은 데스크톱 또는 네트워크 디렉터리 등의 다른 위치에 저장할 수도 있습니다.

## 리포지토리 위치 변경

내 문서 폴더의 기본 위치를 사용하지 않는 경우 Tableau 리포지토리의 새 위치를 지정할 수 있습니다.예를 들어 로컬 컴퓨터 대신, 네트워크 서버에 데이터를 저장해야 하는 경우 Tableau에 원격 리포지토리를 지정할 수 있습니다.

1. 파일 > 리포지토리 위치를 선택합니다.
2. 리포지토리 선택 대화 상자에서 새 리포지토리 위치로 사용할 새 폴더를 선택합니다.
3. 새 리포지토리를 사용하도록 Tableau를 다시 시작합니다.

리포지토리 위치를 변경해도 원래 리포지토리에 포함된 파일은 이동되지 않습니다.대신 파일을 저장할 수 있는 새 리포지토리가 만들어집니다.