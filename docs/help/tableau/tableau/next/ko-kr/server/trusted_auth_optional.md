---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e9a46e5f813a83c0402598cd1d5f1b86123b76e14b8aca8aa21987faf937579b
title: "선택 사항: 클라이언트 IP 매칭 구성"
collection: tableau
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/next/ko-kr/server/trusted_auth_optional.md
canonical_url: https://help.tableau.com/v0.0/server/ko-kr/trusted_auth_optional.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5a354b11a29bc24d3c23da7f5851afe3751a4807e01d8222a08f11c6d0124a95
description: Configure client IP matching for trusted authentication.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 선택 사항: 클라이언트 IP 매칭 구성

기본적으로 Tableau Server는 티켓을 만들거나 교환할 때 클라이언트 웹 브라우저의 IP 주소를 고려하지 않습니다. 변경하려면 다음 두 가지를 수행해야 합니다. 티켓을 얻는 POST 요청에서 `client_ip` 매개 변수를 사용하여 IP 주소를 지정하고 아래 단계를 수행하여 클라이언트 IP 주소 매칭을 강제 수용하도록 Tableau Server를 구성합니다.

1. TSM CLI를 열고 다음 명령을 입력합니다.
    
    tsm configuration set -k wgserver.extended\_trusted\_ip\_checking -v true
2. 그런 다음 아래 명령을 입력합니다.
    
    tsm pending-changes apply 
    
    보류 중인 변경 내용을 적용하려면 서버를 다시 시작해야 하는 경우 `pending-changes apply` 명령은 서버가 다시 시작됨을 알리는 메시지를 표시합니다. 서버가 중지된 경우에도 이 메시지가 표시되지만 이 경우 다시 시작은 없습니다. `--ignore-prompt` 옵션을 사용하여 이 메시지를 표시하지 않을 수 있지만 다시 시작 동작은 변경되지 않습니다. 변경 내용을 적용해도 다시 시작할 필요가 없는 경우 메시지 없이 변경 내용이 적용됩니다. 자세한 내용은 [tsm pending-changes apply](https://help.tableau.com/v0.0/server/ko-kr/cli_pending-changes.htm#pending-changes-apply)를 참조하십시오.