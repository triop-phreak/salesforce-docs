---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f9800aad44e628bb76129cd23b5cce1f6a6e719586f277943e66c403fb27ab89
title: 실행 취소 및 다시 실행
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/inspectdata_undo.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/inspectdata_undo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 191e11146c9acde0b91bb049fe842277b9d46af46859f7fa51c625a0db8e2c6c
description: Use undo and redo to step through actions in Tableau Desktop and the web.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 실행 취소 및 다시 실행

Tableau Desktop뿐만 아니라 Tableau Cloud 및 Tableau Server의 콘텐츠 보기 및 작성 모드에서 거의 모든 동작을 원하는 횟수만큼 실행 취소하고 다시 실행할 수 있습니다.예를 들어 직전에 본 시트로 빠르게 돌아가거나 편집 중인 데이터 원본의 변경 내용을 순환시킬 수 있습니다.

실행 취소 및 다시 실행 기록은 종료 시까지 모든 워크시트에서 저장됩니다. 세션 간에는 기록이 저장되지 않습니다.

## 바로 가기 키

변경 내용을 빠르게 실행 취소하거나 다시 실행하려면 다음과 같은 바로 가기 키를 사용합니다.

- Windows에서는 Ctrl+Z를 눌러 실행 취소하고 Ctrl+Y를 눌러 다시 실행합니다.
- macOS에서는 Command+Z를 눌러 실행 취소하고 Command+Shift+Z를 눌러 다시 실행합니다.

## 실행 취소 및 다시 실행 단추

Tableau Desktop, Tableau Cloud 및 Tableau Server의 왼쪽 위에서 실행 취소 및 다시 실행 단추를 클릭할 수 있습니다.

다음은 이러한 단추가 Tableau Desktop에서 어떻게 나타나는지 보여줍니다.

![편집 툴바에서 실행 취소 및 다시 실행 단추가 하이라이트되어 있습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/undo_desktop.png)

또한 Tableau Cloud 및 Tableau Server에서 어떻게 나타나는지도 보여줍니다.

![가로 막대 차트입니다.실행 취소 및 다시 실행 단추가 하이라이트되어 있습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/undo_browser.png)

브라우저 창이 더 좁은 경우 단추가 다음과 같이 나타납니다.

![가로 막대 차트입니다.화살표로 표현된 실행 취소 및 다시 실행 단추가 하이라이트되어 있습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/undo_browser_collapsed.png)

## 이러한 단추의 툴바가 표시되지 않음

몇 가지 옵션이 있습니다.위의 [바로 가기 키](#Keyboard)를 사용하거나 다음을 수행합니다.

- Tableau Desktop의 경우 창 > 툴바 표시를 선택합니다.
- Tableau Cloud 또는 Tableau Server의 내장된 뷰인 경우 콘텐츠 소유자에게 "toolbar" [URL 매개 변수](https://help.tableau.com/current/pro/desktop/ko-kr/embed_list.htm)를 사용하여 툴바 숨기기를 취소하도록 요청합니다.

이제 Tableau에서 몇 가지 단순한 변경을 수행한 후 변경 내용을 실행 취소하고 다시 실행합니다!