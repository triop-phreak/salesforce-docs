---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 427359cadf95545e03167532e65f90eef033bb408d13ee84a0c2885c6e901e5f
title: 기본 제공 알림
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/blueprint/bp_built_in_alerts.md
canonical_url: https://help.tableau.com/current/blueprint/ko-kr/bp_built_in_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6cd2e02c0aee6290260fded70397eb1dacfe4fdf83565c03835defb6a27d1241
description: Blueprint overview of built-in Tableau Server and Cloud alerts for process and service health.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 기본 제공 알림

> [!TIP]
> 
> 이 콘텐츠는 조직이 데이터를 사용하여 영향력을 높이는 방법을 분석 및 개선하는 데 도움을 주는 성숙도 프레임워크인 Tableau Blueprint의 일부입니다. 여정을 시작하려면 [평가](https://www.tableau.com/ko-kr/learn/webinars/tableaus-blueprint-self-assessment)를 수행하십시오.

## Tableau Server

Tableau Server 프로세스가 중단되면, 중단된 프로세스에 따라 응용 프로그램의 상태가 저하되거나 실패하게 됩니다. 설치 및 구성([Windows](https://help.tableau.com/current/server/ko-kr/install_config_top.htm) | [Linux](https://help.tableau.com/current/server-linux/ko-kr/install_config_top.htm)) 중에, Tableau Server는 지정된 이메일 배포 목록에 [시스템 알림과 실패](https://help.tableau.com/current/server/ko-kr/email.htm)를 전달할 수 있도록 [SMTP 이메일 서버로 구성](https://help.tableau.com/current/server/ko-kr/config_smtp.htm)됩니다. 시스템 알림이 사용되면 프로세스 작동, 중단, 장애 조치 이벤트, 디스크 공간 제약 등에 대한 알림이 이메일로 전달됩니다. 아래 권장 설정을 참조하십시오.

![서버 이벤트에 대한 이메일 알림을 구성하는 대화 상자입니다.](/tableau/current/ko-kr/blueprint/ko-kr/Img/bp_built_in_alerts.png)

모범 사례 권장 사항:

Tableau 서비스 관리자에서 프로세스 작동, 중단 및 장애 조치 이벤트, 라이선스 보고, 디스크 공간에 대한 시스템 상태 모니터링을 활성화하십시오. 알림을 위해서는 개인 이메일 주소 대신 관리자 이메일 배포 그룹을 사용하십시오. [Resource Monitoring Tool](https://help.tableau.com/current/server/ko-kr/rmt-intro.htm)을 사용 중인 경우 임계값을 동기화된 상태로 유지하십시오.

## Tableau Cloud

Tableau가 인시던트를 생성하거나 업데이트하거나 해결할 때 이메일 또는 SMS 알림을 받을 수 있도록 Tableau Cloud 사이트 관리자는 [Salesforce Trust](https://status.salesforce.com/products/tableau) 업데이트를 구독해야 합니다. 언제든 [Salesforce Trust](https://status.salesforce.com/products/tableau) 페이지를 방문해 시스템 상태를 확인할 수 있습니다.

추출 새로 고침 실패의 경우, Tableau Cloud 사이트 관리자는 데이터 원본의 예약된 추출 새로 고침이 성공적으로 완료되지 않을 때 Tableau Cloud에서 데이터 원본의 소유자에게 이메일을 보내도록 설정해야 합니다. 그러면 데이터 원본 소유자는 자신의 계정 설정에서 개별적으로 선택을 취소할 수 있습니다. 자세한 내용은 [추출 새로 고침 실패 시 소유자에게 알림](https://help.tableau.com/current/online/ko-kr/to_refresh_enable_emails.htm)을 참조하십시오. Tableau Bridge를 통해 새로 고쳐지는 데이터 원본의 경우 알림이 달라집니다. 자세한 내용은 [Bridge의 이메일 알림 관리](https://help.tableau.com/current/online/ko-kr/to_bridge_alerts.htm)를 참조하십시오.