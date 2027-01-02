---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5e5a56bcd08f16dda390625177b0ba04dfc7619eb83bd49bef3b2b5eafff4964
title: WDC 문제 해결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/trouble_WDC_server.md
canonical_url: https://help.tableau.com/current/server/ko-kr/trouble_WDC_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b34049b046e37a4981a52182cc16ddd1c9796c97fcfe7557b038d5dcb76c8e94
description: Troubleshoot Web Data Connector (WDC) problems on Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# WDC 문제 해결

WDC(웹 데이터 커넥터)는 Tableau에서 아직 커넥터가 없는 데이터 원본에 HTTP를 통해 액세스할 수 있는 데이터 연결을 제공하는 웹 페이지입니다. 이 항목에서는 WDC와 관련하여 발생할 수 있는 잠재적 문제를 다룹니다.

## ‘Render process terminated - render process crashed (exit code=-2147483645)’ 오류와 함께 WDC 추출 새로 고침이 실패함

Tableau Server가 실행되는 컴퓨터의 관리자 그룹에 포함되지 않은 ‘서비스 계정’ 서비스 계정을 사용하는 것이 좋습니다. 이는 보안 목적의 모범 사례지만 데이터 원본 및 WDC와 관련된 연결 문제에도 영향을 미칩니다. WDC 추출 새로 고침 실패와 관련된 이 특정 연결 문제는 ‘서비스 계정’ 서비스 계정이 Tableau Server 컴퓨터의 관리자 그룹 멤버인 경우 발생할 수 있습니다. 이 문제를 해결하려면 컴퓨터의 관리자 권한을 포함하지 않도록 ‘서비스 계정’ 서비스 계정을 업데이트하십시오.

이 문제에 대한 자세한 내용은 [Tableau 기술 자료](https://kb.tableau.com/articles/Issue/wdc-extract-refresh-failed-with-error-render-process-terminated-render-process-crashed-exit-code-2147483645?lang=ko-kr)를 참조하십시오.

‘서비스 계정’ 서비스 계정을 만들거나 업데이트할 때의 모범 사례에 대한 자세한 내용은 ['서비스 계정' 서비스 계정 만들기](https://help.tableau.com/current/server/ko-kr/runas_acct.htm#best)를 참조하십시오.