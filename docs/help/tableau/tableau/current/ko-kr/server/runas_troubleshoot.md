---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da153f9098a6f1b1b8f60f8e337d484085ee4c10e04e504bbe4f172e2a03c0ce
title: "'서비스 계정 사용자' 문제 해결"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/runas_troubleshoot.md
canonical_url: https://help.tableau.com/current/server/ko-kr/runas_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c81cf5de9164f37bd1d86d632c00a59dd69db03ea1ae6500c4b400ec8f573e7a
description: Troubleshoot Run As service account permission issues in Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# '서비스 계정 사용자' 문제 해결

['서비스 계정' 서비스 계정](https://help.tableau.com/current/server/ko-kr/runas.htm) 항목에 설명된 것과 같이 Tableau Server는 설치된 컴퓨터에 대한 관리자 권한과 같은 액세스 권한을 필요로 합니다. 따라서 '서비스 계정' 서비스 계정을 업데이트하면 해당 계정의 Tableau 컴퓨터에 대한 사용 권한이 백그라운드 프로세스를 통해 구성됩니다. 그러나 일부 복잡한 배포 시나리오의 경우 로컬 Tableau Server 컴퓨터에 대한 '서비스 계정' 서비스 계정 사용 권한을 확인하거나 수동으로 구성해야 할 수 있습니다. 이 섹션을 사용하여 배포에서 Tableau Server를 실행하는 컴퓨터에 구성된 사용 권한을 확인합니다. 이 섹션에는 '서비스 계정' 서비스 계정에 대한 사용 권한을 설정하고 보안 정책을 구성하는 방법을 설명하는 절차도 포함되어 있습니다.

## 이 섹션의 다른 문서