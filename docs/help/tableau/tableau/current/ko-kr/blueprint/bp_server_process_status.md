---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ded31f4536d4ad0a47f9e9eef7cfffaf26ad4ff83cbd503dbcf99a28bb3fb59c
title: Tableau Server 프로세스 상태
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/blueprint/bp_server_process_status.md
canonical_url: https://help.tableau.com/current/blueprint/ko-kr/bp_server_process_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a408cf95cebaed47ebfeb3f25cd1ad223f25ea8025abf31b0498bdbb8d28a19d
description: Blueprint reference for interpreting Tableau Server process statuses such as Active, Busy, and Passive.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 프로세스 상태

> [!TIP]
> 
> 이 콘텐츠는 조직이 데이터를 사용하여 영향력을 높이는 방법을 분석 및 개선하는 데 도움을 주는 성숙도 프레임워크인 Tableau Blueprint의 일부입니다. 여정을 시작하려면 [평가](https://www.tableau.com/ko-kr/learn/webinars/tableaus-blueprint-self-assessment)를 수행하십시오.

참고: 이 항목의 내용은 Tableau Server에만 적용됩니다.

Tableau Server가 제대로 작동하면 프로세스는 대부분 활성, 사용 중 또는 비활성(리포지토리)으로 표시됩니다. 아래 목록은 가능한 프로세스 상태를 설명합니다.

- 활성 — 프로세스가 의도한 대로 작동합니다. 가능한 활성 상태에 대한 자세한 내용은 [서버 프로세스 문제 해결](https://help.tableau.com/current/server/ko-kr/service_status_troubleshoot.htm)의 파일 저장소를 참조하십시오.

- 사용 중 — 프로세스가 일부 작업을 완료하고 있습니다. 자세한 내용은 [서버 프로세스 문제 해결](https://help.tableau.com/current/server/ko-kr/service_status_troubleshoot.htm)의 파일 저장소 및 리포지토리를 참조하십시오.

- 비활성 — 리포지토리가 비활성 모드에 있습니다.

- 라이선스 없음 — 프로세스에 라이선스가 없습니다.

- 중단됨 — 프로세스가 중단되었습니다. 이 상태의 의미는 프로세스에 따라 다릅니다.

- 상태를 알 수 없음 — Tableau Server가 프로세스의 상태를 결정할 수 없습니다.

프로세스의 상태를 알아보려면 [Tableau Server 상태 페이지](https://help.tableau.com/current/server/ko-kr/service_viewstatus.htm) 또는 [Tableau 서비스 관리자 상태 페이지](https://help.tableau.com/current/server/ko-kr/sign_in_tsm.htm)로 이동하십시오. 이러한 페이지에는 프로세스가 예상대로 실행되지 않는 경우 참조할 수 있는 문제 해결 설명서 링크와 함께 Tableau Server 프로세스가 포함되어 있습니다. 프로세스의 상태 표시기를 마우스오버하면 도구 설명에 프로세스가 실행되고 있는 노드 이름과 포트가 표시됩니다.  
  
![/var/folders/9n/n72\_qt994kb\_ds5srmg219ld6pmw9\_/T/com.microsoft.Word/WebArchiveCopyPasteTempFiles/1\_updated.png](/tableau/current/ko-kr/blueprint/ko-kr/Img/bp_server_process_status_635x369.png)

2019.3부터 [Tableau Advanced Management](https://help.tableau.com/current/server/ko-kr/itm_intro.htm)의 일부로 라이선스가 부여되는 [Resource Monitoring Tool](https://help.tableau.com/current/server/ko-kr/rmt-intro.htm)은 프로세스 상태를 포함한 Tableau Server의 모든 기능에 대한 포괄적인 상태를 웹 사용자 인터페이스를 사용하여 제공합니다. Resource Monitoring Tool은 기본적으로 15초마다 Tableau Server의 http://{TableauServerUrl}/admin/systeminfo.xml 페이지를 폴링하여 상태를 확인합니다. 연속 3회의 폴링 간격 동안 오프라인 상태이거나 30초 내에 응답하지 않으면, 중요 인시던트가 생성됩니다. 자세한 내용은 [환경이 중단됨](https://help.tableau.com/current/server/ko-kr/rmt-incidents-environment-down.htm)을 참조하십시오.

외부 엔터프라이즈 모니터링 도구와 통합하려면 TSM REST API를 사용하여 각 프로세스의 [상태](https://help.tableau.com/v0.0/api/tsm_api/ko-kr/docs/tsm-reference.htm#status)를 가져오십시오.

모범 사례 권장 사항:

오류가 발생하는 경우에는 온라인 도움말에서 [서버 프로세스 문제 해결](https://help.tableau.com/current/server/ko-kr/service_status_troubleshoot.htm)을 검토하고, 추가 지원을 위해 Tableau 지원에 연락해야 하는 경우에는 로그 스냅샷을 준비해 주십시오.