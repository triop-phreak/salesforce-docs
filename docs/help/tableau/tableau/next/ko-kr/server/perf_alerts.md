---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c50832bd9f2a33be273995279b4f31ff4471baae2e09676a72c384b3ed1b3f2
title: Tableau Server 알림
collection: tableau
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/next/ko-kr/server/perf_alerts.md
canonical_url: https://help.tableau.com/v0.0/server/ko-kr/perf_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2943aac97cdddbabf674d8913fa0b533d2b3ba02073c1bfefde39017a1a639d
description: Set up email notifications for disk space and process events on Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 알림

서버의 디스크 공간이 부족한 경우와 서버 프로세스가 중지되거나 시작된 경우에 대한 이메일 알림을 설정할 수 있습니다. 이러한 상황은 시급히 해결해야 하는 문제가 있다는 의미인 경우가 많습니다.

알림을 보내려면 Tableau Server가 메일 서버, 즉 SMTP(Simple Mail Transfer Protocol) 서버에 연결해야 합니다. SMTP 서버는 아웃바운드 이메일 메시지를 보내는 데 사용할 수 있는 서비스입니다. 수신 이메일은 처리하지 않습니다. 알림을 구성하기 전에 먼저 Tableau Server를 구성하여 SMTP 메일 서버와 통신하도록 해야 합니다. 자세한 내용은 [SMTP 설정 구성](https://help.tableau.com/v0.0/server/ko-kr/config_smtp.htm)을 참조하십시오.

SMTP 메일 서버를 구성한 후에는 모니터링 서버 상태 이벤트에 대한 알림을 설정할 수 있습니다. 자세한 내용은 [서버 이벤트 알림 구성](https://help.tableau.com/v0.0/server/ko-kr/email.htm)을 참조하십시오.