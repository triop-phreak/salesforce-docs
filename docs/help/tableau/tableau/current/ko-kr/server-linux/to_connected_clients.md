---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3900c42db8f522c902b126b07015fde073eb387eb5292ebc77d14c28e6d29f6
title: 연결된 클라이언트에서 직접 사이트 액세스
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/to_connected_clients.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/to_connected_clients.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6296936856e41a52a994e153d91135928cf533989701378a643ab81ec7480410
description: Manage direct access to sites from connected Tableau clients.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 연결된 클라이언트에서 사이트 액세스

기본적으로 Tableau Server에서는 사용자가 Tableau _클라이언트_에서 직접 사이트에 액세스하도록 허용합니다. 이 액세스는 사용자가 클라이언트에서 처음 로그인할 때 자격 증명을 제공한 후 부여됩니다. 이 경우 클라이언트는 Tableau 응용 프로그램이거나 Tableau Server와 정보를 교환할 수 있는 서비스입니다. Tableau 클라이언트의 예로는 Tableau Desktop, Tableau Prep Builder 및 Tableau Mobile이 있습니다.

Tableau Server에서 _연결된 클라이언트_를 설정하는 방식은, 사용자가 클라이언트에서 로그인할 때 사용자를 고유하게 식별하는 보안 새로 고침 토큰을 생성하는 것입니다.