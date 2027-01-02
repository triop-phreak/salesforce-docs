---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1f252847d2104117fe0c0a6a951adecdd4c1781ec62443d55423972937fb24aa
title: Tableau Server에서 사용자 지정 글꼴 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/customize_fonts.md
canonical_url: https://help.tableau.com/current/server/ko-kr/customize_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3a892eb9cad3c1136f9d4ab4a0937f65b855c13f1545970ec59aa60e41909889
description: Use custom fonts by installing them on the machine that is running Tableau Server and on any clients that connect to Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server에서 사용자 지정 글꼴 사용

Tableau Server에서 사용자 지정 글꼴을 사용할 수 있습니다. 이 작업을 수행할 때 사용자에게 의도한 환경을 보장하는 가장 안전한 방법은 다음 사항을 고려하는 것입니다.

\-- Tableau Server가 실행되고 있는 컴퓨터에 글꼴을 설치해야 합니다. Windows 서버에서 모든 사용자용 글꼴을 설치합니다(모든 사용자를 위해 설치 선택). 글꼴을 설치한 후 새 글꼴을 사용하려면 Tableau Server를 다시 시작합니다.
- Tableau Server에 연결할 모든 클라이언트 컴퓨터에 글꼴을 설치해야 합니다. 브라우저에서 글꼴을 올바로 표시하려면 로컬에 글꼴을 설치해야 합니다.
- 최상의 방법은 모든 주요 브라우저에 기본적으로 설치되어 있는 "웹 안전" 글꼴을 사용하는 것입니다. 그러면 클라이언트 컴퓨터에서 글꼴이 올바로 표시될 가능성이 높아집니다.
- 브라우저마다 동일한 글꼴을 서로 다르게 렌더링하므로 클라이언트 브라우저에 사용자 지정 글꼴이 설치되어 있는 경우에도 다른 브라우저와 모양이 다를 수 있습니다. 특히 의도적인 효과를 위해 특정 간격이 사용된 댓글이나 제목이 있는 경우 이러한 차이가 심해질 수 있습니다.

**참고:** Windows에서 글꼴을 설치하는 것에 대한 자세한 내용은 [Microsoft 기술 자료](https://support.microsoft.com/ko-kr/kb/314960)를 참조하십시오.