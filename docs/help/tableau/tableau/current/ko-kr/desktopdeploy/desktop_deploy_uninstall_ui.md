---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c46a3838d742ead96195c7436e816ae46698145337a52bdbeb7a15cc473e0b8c
title: 사용자 인터페이스 제거 프로그램 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/desktopdeploy/desktop_deploy_uninstall_ui.md
canonical_url: https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_uninstall_ui.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aeb2ba89ad0a15956058c1de80d1933f869593cf435acbb8a62866ea93880455
description: Uninstall Tableau Desktop or Prep Builder using the user interface uninstaller.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Public
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사용자 인터페이스 제거 프로그램 사용

컴퓨터에 다수의 Tableau Desktop과 Tableau Prep Builder 설치가 있을 수 있습니다. 이전 버전을 제거하거나 기본 설정으로 새 설치를 수행하려는 경우 기본 설정, 저장된 응용 프로그램 상태 및 샘플 파일을 포함하여 제품을 완전히 제거할 수 있습니다.

**Windows**

1. 제어판 > 프로그램 \> 프로그램 및 기능으로 이동합니다.
2. 프로그램 목록에서 Tableau 제품을 마우스 오른쪽 단추로 클릭하고 제거/변경을 선택합니다.
3. 설정 수정 메뉴에서 제거를 선택합니다.
4. C:/Program Files/Tableau로 이동합니다.
5. 제거한 Tableau 제품 버전의 Tableau <version\> 폴더를 삭제합니다.

**Mac**

1. 응용 프로그램 폴더에서 Tableau 응용 프로그램을 삭제합니다.
2. 도큐먼트 폴더에서 내 Tableau 리포지토리를 삭제합니다. 사용자가 생성한 모든 파일은 보존되어야 합니다. 내 Tableau 리포지토리를 삭제하는 대신 폴더 이름을 바꿔도 됩니다. 예: _내 Tableau 리포지토리 백업_.
3. 라이브러리 폴더의 환경 설정에서 이름이 com.tableau로 시작되는 모든 파일을 삭제합니다.
4. 라이브러리 폴더의 저장된 응용 프로그램 상태에서 이름이 com.tableau로 시작되는 모든 폴더를 삭제합니다.

Mac에서 일부 폴더는 숨겨져 있습니다.

- 숨겨진 폴더를 표시하려면 Command+Shift+마침표를 누릅니다.
- 숨겨진 폴더로 이동하려면:
    1. Finder에서 이동 > 폴더로 이동...을 선택합니다 (Command+Shift+G).
    2. 대화 상자에서 ~/Library/Preferences와 같은 폴더 이름을 입력합니다.

> ~는 /Users/<_username_\>에 있는 현재 사용자의 홈 디렉터리에 대한 바로 가기입니다. 영향을 받는 컴퓨터의 여러 사용자가 Tableau Desktop 또는 Tableau Prep을 사용하는 경우 각 사용자에 대해 2~4단계를 반복합니다.