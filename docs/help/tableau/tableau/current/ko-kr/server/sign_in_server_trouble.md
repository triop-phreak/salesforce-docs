---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4526a4efe7894b5586df0d926f50e1355657c282bde550fc32a2e57bb10d369c
title: 서버 로그인 문제 해결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/sign_in_server_trouble.md
canonical_url: https://help.tableau.com/current/server/ko-kr/sign_in_server_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b42df0e2376ffd4ac19187e525086596edc490a1651e7378df4d82efa870dca2
description: Troubleshoot sign-in problems for TSM and Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 서버 로그인 문제 해결

TSM(Tableau 서비스 관리자)과 Tableau Server는 서로 다른 로그인 옵션을 제공합니다.

- **TSM** - TSM에 로그인할 수 없는 경우 TSM이 설치된 컴퓨터에 대한 관리 권한이 있는 사용자의 자격 증명을 사용하고 있는지 확인하십시오. 이 사용자는 Tableau Server 관리자일 수도 있고 아닐 수도 있습니다. 이는 웹 UI 또는 CLI에 로그인하는 경우에도 적용됩니다. 자세한 내용은 [Tableau 서비스 관리자 웹 UI에 로그인](https://help.tableau.com/current/server/ko-kr/sign_in_tsm.htm)을 참조하십시오.
- **Tableau Server**—
    
    - 관리자: Tableau Server에 관리자로 로그인하는 경우 Tableau Server에서 관리자 역할이 있는 사용자의 자격 증명을 사용해야 합니다. 초기 관리자는 Tableau를 처음 설치할 때 만들지만 Tableau를 설치한 후 실행하는 동안 다른 사용자를 관리자로 추가할 수 있습니다. 자세한 내용은 [Tableau Server 관리 영역에 로그인](https://help.tableau.com/current/server/ko-kr/sign_in_server_admin.htm)을 참조하십시오.
    - 관리자가 아닌 사용자: Tableau Server에 사용자로 로그인하는 경우 Tableau Server에 추가된 사용자의 자격 증명을 사용해야 합니다. 자세한 내용은 [Tableau Server 또는 Tableau Cloud에 로그인](https://help.tableau.com/current/pro/desktop/ko-kr/sign_in_server.htm)을 참조하십시오.
        
        **참고:** 유효한 자격 증명이 있는 사용자가 Tableau Server에 로그인할 수 없는 경우 보류 중인 변경 내용을 적용하지 않고 노드를 추가하지 않았는지 확인하십시오. 보류 중인 새 노드가 있는 경우 Tableau Server에 로그인하지 못할 수 있습니다.

## 문제 해결 시나리오

### TSM 초기화 화면이 표시되지 않음

Tableau Server를 설치하거나 업그레이드할 때 브라우저가 열리지만 아무것도 표시되지 않는 경우 신뢰할 수 있는 사이트 목록에 호스트 이름을 추가해야 할 수 있습니다. 또는 브라우저 캐시를 지우거나 다른 브라우저를 사용합니다. 자세한 내용은 [Tableau 기술 자료](https://kb.tableau.com/articles/issue/tsm-initialization-window-does-not-render-in-server-side-web-browser-window?lang=ko-kr)를 참조하십시오.