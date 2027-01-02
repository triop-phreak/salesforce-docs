---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c73b6d7cdd1f6a8b2544eb3e45ba060a339e637bbde9158cacc256ff1a062ea8
title: Tableau Server에서 사용자 지정 글꼴 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/customize_fonts.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/customize_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0d0cb55ca36a93931dd5eea812bf2f56e6005d6d134bdeea29acef610e8f7bcc
description: Use custom fonts by installing them on the machine that is running Tableau Server and on any clients that connect to Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server에서 사용자 지정 글꼴 사용

Tableau Server에서 사용자 지정 글꼴을 사용할 수 있습니다. 이 작업을 수행할 때 사용자에게 의도한 환경을 보장하는 가장 안전한 방법은 다음 사항을 고려하는 것입니다.

\-- Tableau Server가 실행되고 있는 컴퓨터에 글꼴을 설치해야 합니다. 글꼴을 설치한 후 새 글꼴을 사용하려면 Tableau Server를 다시 시작합니다.
- Tableau Server에 연결할 모든 클라이언트 컴퓨터에 글꼴을 설치해야 합니다. 브라우저에서 글꼴을 올바로 표시하려면 로컬에 글꼴을 설치해야 합니다.
- 최상의 방법은 모든 주요 브라우저에 기본적으로 설치되어 있는 "웹 안전" 글꼴을 사용하는 것입니다. 그러면 클라이언트 컴퓨터에서 글꼴이 올바로 표시될 가능성이 높아집니다.
- 브라우저마다 동일한 글꼴을 서로 다르게 렌더링하므로 클라이언트 브라우저에 사용자 지정 글꼴이 설치되어 있는 경우에도 다른 브라우저와 모양이 다를 수 있습니다. 특히 의도적인 효과를 위해 특정 간격이 사용된 댓글이나 제목이 있는 경우 이러한 차이가 심해질 수 있습니다.

**참고:** Linux에서 글꼴을 설치하는 방법에 대한 자세한 내용은 사용 중인 Linux 배포판의 설명서 및 지원 자료를 참조하십시오.