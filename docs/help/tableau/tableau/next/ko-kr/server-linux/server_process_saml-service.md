---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b118fbb7e137c5c2ec55127c0dfed8a7cfb0be1c504e5056e0462bf96461ee6a
title: Tableau Server SAML 서비스
collection: tableau
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/next/ko-kr/server-linux/server_process_saml-service.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ko-kr/server_process_saml-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 14959a4fab4ea26b204c0df20443534662e1b00d62f22d762841f93465191b68
description: Understand the Tableau Server SAML Service for site-specific SAML.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server SAML 서비스

사이트 관련 SAML을 사용하도록 설정된 Tableau Server 설치의 경우 응용 프로그램 서버로 구성된 각 노드에도 SAML 서비스 인스턴스가 실행되고 있어야 합니다. 이 서비스는 서버에서 사이트 관련 SAML을 사용하도록 설정된 경우 자동으로 구성됩니다.

- 버전 2023.1.x 이상에서는 사이트 SAML을 사용하도록 설정할 때까지 Tableau Server에서 SAML 서비스가 표시되지 않습니다.
- 버전 2022.3.x 이하에서는 사이트 SAML이 사용되지 않으면 Tableau Server에서 SAML 서비스가 중지됨 상태로 표시됩니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>프로세스</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> SAML Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>상태</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> SAML Service 프로세스의 상태는 상태 페이지에 표시되지 않습니다. TSM CLI를 사용하여 상태를 확인하십시오. 자세한 내용은 <a href="https://help.tableau.com/v0.0/server-linux/ko-kr/service_viewstatus.htm" class="xref">서버 프로세스 상태 보기</a>를 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>로깅</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> SAML Service 프로세스로 인해 생성된 로그는 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>samlservice</code>에 위치합니다. 자세한 내용은 <a href="https://help.tableau.com/v0.0/server-linux/ko-kr/logs_loc.htm" class="xref">Tableau Server 로그 및 로그 파일 위치</a>를 참조하십시오.</td></tr></tbody></table>

이 프로세스가 실패 상태가 되면 사용자 요청이 이 노드의 응용 프로그램 서버로 라우팅되는 경우 사용자가 Tableau Server에 로그인할 수 없게 됩니다. 다른 프로세스와 마찬가지로 SAML 서비스가 포함된 노드가 실패하면 실패한 프로세스가 몇 초 내에 자동으로 다시 시작됩니다.