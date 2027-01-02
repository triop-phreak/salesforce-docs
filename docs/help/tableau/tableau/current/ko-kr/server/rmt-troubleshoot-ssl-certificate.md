---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 139b55be5ec4254034a9b891c9b1bd6c37066c2a4a587154d778a5e6434af9c6
title: SSL 인증서 오류 문제 해결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/rmt-troubleshoot-ssl-certificate.md
canonical_url: https://help.tableau.com/current/server/ko-kr/rmt-troubleshoot-ssl-certificate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 29bb18907614075b9493dd828181e2bf649b8ac46a7e8912ae17db21e2f2680d
description: Troubleshoot SSL certificate errors in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# SSL 인증서 오류 문제 해결

사용자 지정 SSL 인증서 지문을 RMT 서버 구성에 추가하려고 할 때 **서버 구성 테스트**를 선택하면 다음 오류가 표시됩니다.

_Certificate doesn't include accessible private key.(인증서가 액세스 가능한 개인 키를 포함하지 않습니다.)_

이 오류가 발생하는 이유는 키가 내보내기 가능한 일반 텍스트가 아니어서 Resource Monitoring Tool가 개인 키에 액세스할 수 없기 때문입니다. 이 문제를 해결하려면 다음을 수행합니다.

1. **Windows 인증서 관리자**를 사용하여 개인 키가 있는지 확인합니다.
2. certreq.exe를 사용하여 인증서를 받은 후 인증서를 저장한 폴더에서 다음 명령을 실행합니다.
    
    `certreq -accept <name of certificate file>`

그러면 문제가 해결되고 Resource Monitoring Tool에서 사용할 사용자 지정 SSL 인증서 지문을 추가할 수 있게 됩니다.

## 이 작업을 수행할 수 있는 사용자

WMI 쿼리 문제를 해결하려면 컴퓨터의 관리자이자 Resource Monitoring Tool 관리자여야 합니다.