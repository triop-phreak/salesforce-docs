---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cea2bb37d691c1dc0f8ec64ab660effc40704aeb55a5cbd1553f971e83c3a58e
title: 데이터베이스 유지 관리
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/blueprint/bp_database_maintenance.md
canonical_url: https://help.tableau.com/current/blueprint/ko-kr/bp_database_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c7ce310e8a44202a07466948febb0aa639a67bb3a95efaa92b75119dc924711
description: Blueprint guidance on Tableau Server database maintenance to free disk space by clearing old files.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터베이스 유지 관리

> [!TIP]
> 
> 이 콘텐츠는 조직이 데이터를 사용하여 영향력을 높이는 방법을 분석 및 개선하는 데 도움을 주는 성숙도 프레임워크인 Tableau Blueprint의 일부입니다. 여정을 시작하려면 [평가](https://www.tableau.com/ko-kr/learn/webinars/tableaus-blueprint-self-assessment)를 수행하십시오.

참고: 이 항목의 내용은 Tableau Server에만 적용됩니다.

데이터베이스 유지 관리 과정에서는 로그 파일과 임시 파일을 포함하는 이전 파일 및 http\_requests 테이블의 행을 삭제함으로써 Tableau Server 배포에 여유 공간을 만듭니다. 분산 배포에서 Tableau Server를 실행 중인 경우, TSM 컨트롤러 프로세스를 실행 중인 노드에서 [tsm 유지 관리 정리 명령](https://help.tableau.com/current/server/ko-kr/cli_maintenance_tsm.htm#tsm-maintenance-cleanup)을 실행하십시오. 기본적으로 컨트롤러는 클러스터의 초기 노드에 있습니다([Windows](https://help.tableau.com/current/server/ko-kr/cli_maintenance_tsm.htm) | [Linux](https://help.tableau.com/current/server-linux/ko-kr/cli_maintenance_tsm.htm)).

참고: 감사 분석을 위해 http\_requests에 기록 데이터가 필요한 경우, 정리 명령을 실행하기 전에 http\_requests 테이블에서 다른 데이터베이스로 ETL(데이터 준비)을 수행하십시오. 정리 명령이 백업 스크립트의 일부인 경우, http\_requests 테이블의 데이터가 잘립니다.