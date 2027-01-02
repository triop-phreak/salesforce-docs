---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bfe52d77d397341ac3692ce488561e654278cbdbfd14d6fde5ab1e007ab1d27d
title: Tableau Server 클라이언트 파일 서비스
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_process_cfs.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_process_cfs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1118b8496b55229f6ac3fd5fab858b6384400d5e354338b47c14193f34aaa0a8
description: Understand the Tableau Server Client File Service (CFS).
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 클라이언트 파일 서비스

CFS(클라이언트 파일 서비스)는 TSM이 필요로 하는 파일(예: 인증서, 사용자 지정 파일 등)을 저장하고 배포합니다. 클라이언트 파일 서비스에 의해 관리되는 파일은 배포 환경에 배포되기 전에 이름이 바뀌고 난독화됩니다. 이 프로세스에서는 Tableau Services에 필요한 파일 특성도 매개 변수화합니다. 결과적으로, 파일이 파일 시스템의 단일 파일 위치에 매핑되지 않습니다. CFS에서 관리하는 모든 파일을 별도의 컴퓨터에 백업해야 합니다.

다음 파일은 CFS에서 관리합니다.

- SAML 인증서 파일
- SAML 키 파일
- SAML IdP 메타데이터 파일
- OpenID.static.file
- Kerberos.keytab 파일
- LDAP Kerberos keytab 파일
- LDAP Kerberos conf 파일
- 상호 SSL 인증서 파일
- 상호 SSL 해지 파일
- 사용자 지정 머리글 로고 파일
- 사용자 지정 로그인 로고 파일
- 사용자 지정 압축 로고 파일

다음 파일은 CFS에서 관리하거나 배포하지 않습니다.

- 외부 SSL 파일. 외부 SSL의 인증서 및 키 파일은 조정 서비스에 의해 저장되고 관리됩니다. 이러한 파일을 수동으로 배포할 필요가 없습니다.
- LDAP 외부 ID 저장소의 SSL 파일. SSL 인증서 파일을 클러스터의 각 노드에 수동으로 배포해야 합니다. 자세한 내용은 [LDAP 외부 ID 저장소에 암호화된 채널 구성](https://help.tableau.com/current/server-linux/ko-kr/config_encrypt_ldap.htm)을 참조하십시오.

클라이언트 파일 서비스는 파일 저장소가 비즈니스 서비스에 필요한 파일에 대해 수행하는 기능과 매우 유사합니다. 기본적으로 CFS는 Tableau Server 설치의 초기 노드에만 설치됩니다. CFS의 고가용성을 구성하려면 조정 서비스를 배포하는 각 노드에 CFS 인스턴스를 구성하는 것이 좋습니다.

클러스터에 있는 노드가 CFS의 유일한 인스턴스를 실행하는 경우 해당 노드에 장애가 발생하면 CFS로 관리되는 모든 파일이 손실되며 인증서 및 사용자 지정 이미지를 다시 가져오고 관련 구성을 변경하여 CFS를 다시 채워야 합니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>프로세스</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Client File Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>상태</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> Client File Service 프로세스의 상태는 상태 페이지에 표시되지 않습니다. TSM CLI를 사용하여 상태를 확인하십시오. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/service_viewstatus.htm" class="xref">서버 프로세스 상태 보기</a>를 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>로깅</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Client File Service 프로세스로 인해 생성된 로그는 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>clientfileservice</code>에 위치합니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/logs_loc.htm" class="xref">Tableau Server 로그 및 로그 파일 위치</a>를 참조하십시오.</td></tr></tbody></table>

CFS 프로세스가 실패하면 어떻게 됩니까? 클러스터에 적어도 하나의 작동하는 CFS 프로세스가 있는 한 아무 일도 없습니다. 컨트롤러는 파일 전송 요청을 다른 작동하는 CFS 프로세스로 리디렉션합니다.

컴퓨터 자체가 정상적으로 작동하는 한 실패한 클라이언트 파일 서비스 프로세스가 자동으로 다시 시작됩니다.