---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d4dafab629c39a3ca2795b40b894e3dd689db708fb604d5ee683603830d1a3d
title: Tableau Server에서 OpenID Connect의 IdP 변경
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/openid_auth_changing_idp.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/openid_auth_changing_idp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b75f85fc373088bf26fd6464eb9a4437541b6fec848236f7694ec7d46da156b1
description: Change the identity provider (IdP) for OpenID Connect on Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server에서 OpenID Connect의 IdP 변경

이 항목에서는 OpenID Connect를 사용하도록 Tableau Server를 구성한 경우 IdP(ID 공급자)를 변경하는 방법에 대한 자세한 정보를 제공합니다.

## 공급자 변경

Tableau Server에서 사용하도록 구성된 IdP를 변경하려 할 수 있습니다. 변경하려면 첫 번째 IdP를 구성하는 데 사용한 절차를 그대로 따르면 됩니다. 계정을 설정하고, 고객 ID와 암호를 만든 후 해당 정보로 Tableau Server를 구성합니다. 그런 다음 IdP에 Tableau Server의 리디렉션 URL을 제공합니다. 자세한 내용은 [OpenID Connect에 대해 Tableau Server 구성](https://help.tableau.com/current/server-linux/ko-kr/openid_auth_server_config.htm)을 참조하십시오.

### 사용자 식별자 재설정

단, 추가 단계도 수행해야 합니다. Tableau Server 사용자와 이미 연결된 사용자 식별자(`sub` 값 또는 클레임)를 모두 지워야 합니다. 새 IdP가 각 사용자에 대해 서로 다른 `sub` 값을 사용하는 경우 기존 sub 값은 지워야 합니다. 그래야 사용자가 새 IdP를 사용하여 로그인할 때 Tableau Server가 새 `sub` 값을 저장할 수 있습니다.

사용자의 sub 값을 지우려면 `tabcmd reset_openid_sub` 명령을 사용합니다. 다음 예와 같이 개별 사용자의 `sub` 값을 재설정(즉, 지우기)할 수 있습니다.

`tabcmd reset_openid_sub --target-username jsmith`

또한 다음 명령을 사용하면 모든 사용자의 sub 값을 지울 수 있습니다.

`tabcmd reset_openid_sub --all`

**참고:** [ID 풀](https://help.tableau.com/current/server-linux/ko-kr/identity_pools.htm) 멤버의 사용자 식별자를 지우는 것은 지원되지 않습니다.