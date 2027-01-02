---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9fb3a22c71c8b0d42c66376301185321be95319b74e85628eb65e78992f75475
title: 작업 영역 확장 프로그램 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/tableau-studio-workspace-extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/tableau-studio-workspace-extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aeb608b77fb2fb2aac0e44e11454f7266f47b848d0f17862e1acf16ba92731d6
description: 개별 통합 문서 내부가 아니라 작업 영역 수준에서 작동하는 작업 영역 확장 프로그램을 사용하면 사이드 패널 응용 프로그램을 추가하여 Tableau Studio를 사용자 지정할 수 있습니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 작업 영역 확장 프로그램 사용

개별 통합 문서 내부가 아니라 작업 영역 수준에서 작동하는 작업 영역 확장 프로그램을 사용하면 사이드 패널 응용 프로그램을 추가하여 Tableau Studio를 사용자 지정할 수 있습니다.

단일 대시보드 또는 워크시트에 적용되는 대시보드 및 비주얼리제이션 확장 프로그램과 달리, 작업 영역 확장 프로그램을 사용하면 외부 도구를 워크플로우에 연결하고 사용자 지정 작성 기능을 추가할 수 있습니다.

## 작업 영역 확장 프로그램 추가

작업 영역 확장 프로그램은 다른 Tableau 사용자가 Tableau 패키지 파일로 공유한 확장 프로그램 또는 DataApp 리소스 모음으로 가져오거나, 내 Tableau 리포지토리의 확장 프로그램 폴더에 개별적으로 추가할 수 있습니다.

### 독립 실행형 작업 영역 확장 프로그램

1. 확장 프로그램의 .trex 파일을 '내 Tableau 리포지토리'의 '확장 프로그램' 폴더에 다운로드합니다.
2. Tableau Studio에서 확장 프로그램을 선택한 다음 작업 영역 확장 프로그램 추가를 선택합니다.
3. Tableau 리포지토리 폴더로 이동하여 확장 프로그램을 선택한 다음 열기를 누릅니다.

확장 프로그램이 작업 영역에 로드되고 툴바에 아이콘이 나타납니다.

### 패키지에 포함된 작업 영역 확장 프로그램

패키지를 사용하면 DataApps 및 확장 프로그램(예: 작업 영역, 비주얼리제이션 및 대시보드 확장 프로그램)과 함께 웹 콘텐츠를 .tpkg 파일 내에 직접 번들로 묶어 쉽게 공유할 수 있습니다.

1. 패키지 파일을 Tableau 리포지토리 폴더에 다운로드합니다.
2. Tableau Studio에서 파일을 선택한 다음 패키지 가져오기를 선택합니다.
3. Tableau 리포지토리 폴더로 이동하여 패키지를 선택한 다음 열기를 누릅니다.

패키지가 작업 영역에 로드되고 툴바에 아이콘이 나타납니다.

## 작업 영역 확장 프로그램 관리

언제든지 작업 영역 확장 프로그램을 삭제하거나 사용하지 않도록 설정할 수 있습니다.

1. Tableau Studio에서 확장 프로그램을 선택한 다음 작업 영역 확장 프로그램 관리를 선택합니다.
2. 열린 대화 상자에서 작업 영역 확장 프로그램을 찾습니다.
3. 확장 프로그램을 사용하지 않도록 설정하려면 사용 단추를 해제한 다음 확인을 누릅니다.
4. 확장 프로그램을 삭제하려면 확장 프로그램 오른쪽에 있는 휴지통 아이콘을 선택합니다.
5. 나타나는 확인 대화 상자에서 예를 눌러 삭제를 확인합니다.

**참고**: 작업 영역에서 확장 프로그램을 제거해도 Tableau 리포지토리 폴더에 저장된 .trex 또는 .tpgk 파일은 삭제되지 않습니다.정돈된 작업 영역을 유지하려면 이 폴더의 파일을 주기적으로 검토하고 정리하는 것이 좋습니다.