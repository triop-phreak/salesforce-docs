---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d87d0e294824facb41ccebafee41b4948dec6e9e4c16e7b7eeacd15ad0edc0d5
title: 백업 및 복원
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/blueprint/bp_backup_restore.md
canonical_url: https://help.tableau.com/current/blueprint/ko-kr/bp_backup_restore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 26fd8c086bbf05bff9b59c0674699412f236b16b5cd5aede25a01f4c57fb9efc
description: Blueprint guidance on performing daily Tableau Server backups to ensure reliable recovery.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 백업 및 복원

> [!TIP]
> 
> 이 콘텐츠는 조직이 데이터를 사용하여 영향력을 높이는 방법을 분석 및 개선하는 데 도움을 주는 성숙도 프레임워크인 Tableau Blueprint의 일부입니다. 여정을 시작하려면 [평가](https://www.tableau.com/ko-kr/learn/webinars/tableaus-blueprint-self-assessment)를 수행하십시오.

참고: 이 항목의 내용은 Tableau Server에만 적용됩니다.

Tableau Server 관리자는 매일 Tableau Server와 해당 데이터를 백업해야 합니다. 이러한 단계를 수행하면 Tableau Server 실행에서 발생하는 손실을 최소화하는 데 도움이 될 수 있습니다. TSM(Tableau 서비스 관리자) 명령줄 도구를 사용하여 통합 문서 및 사용자 메타데이터, 데이터 추출 파일, 서버 구성 데이터 및 로그 파일을 저장하는 Tableau Server의 자체 PostgreSQL 데이터베이스를 포함한 Tableau 데이터를 백업 및 복원([Windows](https://help.tableau.com/current/server/ko-kr/db.htm) | [Linux](https://help.tableau.com/current/server-linux/ko-kr/db.htm))할 수 있습니다. 2018.2부터 Tableau Server의 Windows 및 Linux 버전은 모두 TSM을 사용합니다.