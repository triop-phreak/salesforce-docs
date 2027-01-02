---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4dec1a440480ea6d8a685b57ab8e364e667e1b0c53d9e6fdf8949790de8c35fe
title: 자동 클라이언트 인증 사용 안 함
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/devices_connected_credentials.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/devices_connected_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 43f717de49642e39ec427fd0702402387bb5b72b8731248558727538a863cb0f
description: Disable automatic client authentication so connected clients and PATs must sign in again.
products:
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 자동 클라이언트 인증 사용 안 함

Tableau 연결된 클라이언트(예: Tableau Desktop, Tableau Mobile, Tableau Prep Builder 등) 및 PAT(개인용 액세스 토큰)는 처음 Tableau Server에 로그인한 이후에는 자동으로 인증됩니다. 연결된 클라이언트 세션과 PAT 모두 새로 고침 토큰으로 관리됩니다.

기본적으로 새로 고침 토큰은 1년 후에 재설정됩니다. 새로 고침 토큰은 14일 이내에 사용되지 않으면 만료됩니다. 이러한 값은 서버 관리자가 `refresh_token.absolute_expiry_in_seconds` 및 `refresh_token.idle_expiry_in_seconds` 옵션을 설정하여 변경할 수 있습니다. [tsm configuration set 옵션](https://help.tableau.com/current/server-linux/ko-kr/cli_configuration-set_tsm.htm)을 참조하십시오.

Tableau Server 관리자는 연결된 클라이언트에 자동 인증을 사용하지 않도록 설정할 수도 있습니다. 이 경우 세션 만료는 웹 작성 세션을 관리하는 Tableau Server 세션 동작에 의해서만 제어됩니다. [9.세션 수명 구성 확인](https://help.tableau.com/current/server-linux/ko-kr/security_harden.htm#9.)을 참조하십시오. 웹 작성 세션은 "연결된 클라이언트"로 간주되지 않으며 새로 고침 토큰을 사용하지 않습니다.

Tableau Server에서 즉시 연결된 클라이언트의 연결을 끊고 연결할 때마다 사용자에게 로그인하도록 요구하려면 다음을 수행합니다.

1. Tableau Server에 서버 관리자로 로그인합니다.
2. 사이트 메뉴에서 모든 사이트 관리를 클릭한 다음 설정 > 일반을 클릭합니다.
3. 연결된 클라이언트에서 클라이언트가 Tableau Server에 자동으로 연결하도록 허용 확인란의 선택을 취소합니다.
4. 페이지 상단 또는 하단에서 저장 단추를 클릭합니다.

**참고:** 위에서 설명한 이 설정은 연결된 클라이언트에만 적용되며 PAT 생성 및 상환에는 영향을 미치지 않습니다.