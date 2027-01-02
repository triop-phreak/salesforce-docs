---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 096c891651730d90e58b0210a3cbb758b0833d495d656b64b927cca5fefaf3de
title: Slack용 Tableau 앱 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/slack_tableau.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/slack_tableau.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 99eea155c70c32f75f14de5cede100c9375a3df4004a843dbf5b1bb4e40be2b8
description: Use the Tableau App for Slack to search, share, and receive notifications.
products:
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Slack용 Tableau 앱을 사용하여 알림 수신, 검색 및 공유

Slack용 Tableau 앱을 사용하면 Slack 작업 영역에서 바로 작업하고 협업할 수 있습니다. Tableau 2023.1 이상에서는 Slack용 Tableau 앱에서 뷰 및 통합 문서를 검색하고, 즐겨찾기 및 최근에 본 Tableau 콘텐츠에 손쉽게 액세스할 수 있습니다. Slack용 Tableau 앱을 사용하여 Tableau 비주얼리제이션의 스냅샷을 보고 Tableau 사이트로 돌아가는 링크를 통해 추가로 탐색할 수도 있습니다. 일부 기능(예: Slack에서 Tableau 콘텐츠 공유 및 검색)은 아직 Tableau Server에서 사용할 수 없습니다. 현재, Tableau Server 사용자는 알림을 받을 수 있습니다.

Tableau 2021.3 이상에서는 데이터 기반 알림, 공유 활동 및 댓글 언급에 대한 Tableau 알림을 Slack에서 확인할 수 있습니다. 알림에 액세스 권한이 있는 뷰 또는 통합 문서가 포함되는 경우 시각적 스냅샷도 알림에 포함됩니다.

관리자는 Tableau 사이트를 Slack 작업 영역에 연결하여 전체 조직의 Slack용 Tableau 앱을 지원할 수 있습니다. 자세한 내용은 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/slack_admin.htm) 또는 [Tableau Server](https://help.tableau.com/current/server/ko-kr/slack_admin.htm) 도움말에서 "Tableau와 Slack 작업 영역 통합"을 참조하십시오.

Tableau 관리자가 Tableau 사이트를 Slack 작업 영역에 연결한 후:

1. Slack용 Tableau 앱을 추가합니다.
2. **Tableau에 연결**을 선택합니다.
3. Tableau 사이트에 로그인합니다.
4. **허용**을 선택하여 앱에 권한을 부여합니다.

**참고:** 개인 정보 보호에 대한 자세한 내용은 [개인정보 취급방침(영문)](https://www.salesforce.com/company/privacy)을 참조하십시오.

## Slack에서 검색, 공유 및 최근 항목/즐겨찾기 액세스

Slack용 Tableau 앱의 **홈** 탭에서 Tableau Cloud 사이트의 뷰 및 통합 문서를 검색할 수 있습니다.

원하는 Tableau 콘텐츠를 찾은 후에 Tableau 콘텐츠 이름을 선택하여 Tableau에서 직접 열거나 공유를 선택하여 개인 또는 Slack 채널로 콘텐츠를 전송할 수 있습니다. 사용자 지정 메시지를 작성하여 공유하는 Tableau 콘텐츠에 대한 컨텍스트를 제공할 수도 있습니다.

![Tableau 통합 문서 2개의 결과를 보여주는 Slack용 Tableau 앱의 검색 팝오버](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/slack_search.png)

**스냅샷 공유**를 선택하면 Tableau 콘텐츠의 미리 보기(Slack 링크 펼치기)를 메시지에 포함할 수 있습니다. Tableau 콘텐츠에 데이터 액세스를 제한하는 필터가 없다면 스냅샷을 공유할 수 있습니다(예: 행 수준 보안). 스냅샷은 해당하는 액세스 수준과 관계없이 스냅샷을 공유하는 모든 사람에게 표시됩니다.

![Slack에서 공유된 Tableau 링크(통합 문서 및 통합 문서 세부 정보의 미리 보기 이미지가 포함되어 펼쳐진 링크)](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/slack_unfurl.png)

그리고 Slack 안에서 최근에 본 Tableau 콘텐츠와 Tableau 즐겨찾기에 액세스할 수 있습니다. Slack용 Tableau 앱 **홈** 탭에는 최근에 방문한 Tableau 뷰 또는 통합 문서 5개가 표시됩니다. 즐겨찾는 Tableau 뷰 또는 통합 문서 5개에도 액세스할 수 있습니다.

Tableau 뷰 또는 통합 문서의 이름을 선택하여 Tableau에서 직접 열거나 추가 동작 메뉴(...)를 선택하여 즐겨찾기 또는 최근에 본 Tableau 콘텐츠를 공유할 수 있습니다.

## Slack에서 Tableau 알림 수신

#### 댓글

댓글에서 @을 사용하여 언급될 때 알림을 받아 대화를 계속합니다. 자세한 내용은 [뷰에 댓글 추가](https://help.tableau.com/current/pro/desktop/ko-kr/comment.htm)를 참조하십시오.

![Tableau 댓글에서 사용자를 언급한 다른 사용자를 보여주는 Slack 알림](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/slack_mention.png)

#### 공유

팀원이 뷰, 통합 문서 및 기타 Tableau 자산을 보낼 때 이를 확인합니다. 공유에 대한 자세한 내용은 [웹 콘텐츠 공유](https://help.tableau.com/current/pro/desktop/ko-kr/shareworkbooks.htm)를 참조하십시오.

![공유된 Tableau 통합 문서의 Slack 미리 보기](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/slack_share.png)

#### 데이터 기반 알림

데이터에 대한 임계값을 지정하고 충족될 경우 알림을 받을 수 있습니다. 자세한 내용은 [Tableau Cloud 또는 Tableau Server에서 데이터 기반 알림 보내기](https://help.tableau.com/current/pro/desktop/ko-kr/data_alerts.htm)를 참조하십시오.

![정의된 임계값에 도달한 Tableau 대시보드에 대한 Slack 알림 ](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/slack_dda.png)

## Slack에 대한 Tableau 알림 관리

Tableau 사이트 관리자는 사이트 전체에서 모든 알림을 설정하거나 해제할 수 있습니다. Tableau 관리자와 Slack 작업 영역 관리자는 Tableau 사이트와 Slack을 통합하고 사이트 사용자의 알림 수신 여부를 제어합니다. 사용하도록 설정되고 Tableau 사이트 관리자가 알림을 허용한 경우 모든 사이트 사용자는 Slack에서 Slack용 Tableau 앱을 통해 알림을 받을 수 있습니다. 알림에 영향을 주는 다른 설정이 사이트에 구성되어 있기 때문에 알림 기본 설정을 사용할 수 없는 경우가 있습니다.

Slack 작업 영역에 표시할 알림을 제어하거나 Slack 알림을 해제하려면 페이지 맨 위에서 프로필 이미지 또는 이름 첫 글자를 클릭한 다음 **내 계정 설정**을 선택합니다.

![Tableau의 내 계정 설정 메뉴](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/useracct_menus_acct.png)

알림 아래에서 댓글 언급, 공유 및 데이터 알림에 대한 **Slack** 아래 확인란을 선택하거나 선택 취소합니다.

![Slack 알림 기본 설정(댓글 언급, 공유, 데이터 알림 등)](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/slack_notifysettings.png)

변경 내용 저장을 선택합니다.

자세한 내용은 [계정 설정 관리](https://help.tableau.com/current/pro/desktop/ko-kr/useracct.htm)에서 **알림 설정 변경**을 참조하십시오.

## Slackbot을 Tableau MCP(모델 컨텍스트 프로토콜)에 연결하여 신뢰할 수 있는 답변 얻기

Tableau MCP(모델 컨텍스트 프로토콜)와 Slackbot을 연결한 후에는 Slackbot에게 일반 언어로 데이터에 대해 질문할 수 있습니다. Tableau MCP는 사용자의 컨텍스트와 데이터를 기반으로 하므로, Tableau 사이트를 관리할 수 있고 Slack 메시지, Slack 캔버스 또는 MCP를 통해 Slackbot에 연결된 기타 도구 전체를 아우르는 후속 질문을 Slackbot에게 할 수 있습니다. Tableau MCP에 대해 자세히 알아보려면 [GitHub에서 Tableau MCP 설명서](https://tableau.github.io/tableau-mcp/)를 참조하십시오.

1. [Slack 작업 영역에 Tableau를 통합합니다](https://help.tableau.com/current/online/ko-kr/slack_admin.htm). Tableau와 Slack이 이미 통합된 경우 Tableau 관리자가 [Slack에서 Tableau 사이트 연결을 끊었다가](https://help.tableau.com/current/server/ko-kr/slack_admin.htm#disconnect-a-tableau-site-from-slack) 다시 연결하여 최신 상태로 업데이트해야 할 수 있습니다.
2. [Slack용 Tableau 앱을 추가합니다](https://slack.com/help/articles/202035138-Add-apps-to-your-Slack-workspace). 이 단계에서 Slack 관리자가 필요할 수 있습니다.
3. Slack을 연 다음 Slackbot과의 대화를 엽니다.
4. 앱 아이콘(플러그)을 클릭하여 Tableau MCP가 연결되었는지 확인합니다.
5. 자연스러운 대화체로 Slackbot에게 데이터에 관한 질문해 봅니다.

Tableau MCP를 설정한 후 Slackbot에게 '어떤 데이터 원본에 액세스할 수 있어?' 또는 'Tableau의 데이터에서 어떤 인사이트를 생성할 수 있어?'와 같은 질문을 해 봅니다.

또한 회사 관련 워크플로우 또는 Tableau 사용 모범 사례를 지정하는 스킬을 만들 수 있습니다. 예를 들어 뷰, 데이터 원본, Tableau Pulse 메트릭에 걸쳐 인사이트를 집계하여 주간 보고서를 생성하는 Slackbot 스킬을 만들 수 있습니다. 자세한 내용은 [Slackbot 사용 방법](https://slack.com/help/articles/202026038-How-to-use-Slackbot)을 참조하십시오.

[여러 Tableau 사이트에서 Slackbot에 Tableau MCP를 사용하려면](https://tableau.github.io/tableau-mcp/docs/configuration/mcp-config/authentication/oauth#hosted-tableau-mcp):

1. Tableau 사이트에서 Slack의 연결을 끊습니다.
2. Slack에서 또 다른 Tableau 사이트에 로그인합니다.
3. Slackbot에 다시 연결합니다.