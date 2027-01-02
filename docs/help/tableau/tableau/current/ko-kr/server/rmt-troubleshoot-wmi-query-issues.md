---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 33839816cdda87e1671c3562d46c68a8155685577ae77ab05dbad10ad33538c5
title: WMI 쿼리 문제 해결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/rmt-troubleshoot-wmi-query-issues.md
canonical_url: https://help.tableau.com/current/server/ko-kr/rmt-troubleshoot-wmi-query-issues.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 48c5ff5c450c97692174f199694d258d31deea21cc55e457c1acc57c61148a73
description: Troubleshoot WMI query issues caused by corrupt performance counters in RMT.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# WMI 쿼리 문제 해결

성능 카운터가 손상되면 Resource Monitoring Tool 에이전트에 문제가 표시됩니다. 이 문제는 백그라운더 로그 파일에 보고되며 다음 예제와 유사하게 나타납니다.

```
{  ...  
"Level":  "Error",  ...  
"RenderedMessage":  "Error getting network adapters",  
"Exception":  "System.Management.ManagementException: * Invalid query  *  
       at System.Management.ManagementException.ThrowWithExtendedInfo(ManagementStatus errorCode) ..."  
...  }
```

서버에서 일부 성능 카운터가 누락된 것이 원인일 수 있습니다. 이를 확인하려면 `perfmon.exe`를 실행하여 경고 메시지가 있는지 확인합니다.

`perfmon.exe`에서 성능 카운터 누락이 확인되면 모든 카운터를 다시 작성하여 문제 해결을 시도할 수 있습니다. 아래를 참조하십시오.

**모든 성능 카운터 다시 작성:**

모든 성능 카운터를 다시 작성하려면 관리 명령 프롬프트에 다음 명령을 입력합니다. 각 명령을 입력한 후 ENTER 키를 누릅니다.

```
cd c:\windows\system32
lodctr /R
cd c:\windows\sysWOW64
lodctr /R
```

그런 다음 WMI(Windows Management Instrumentation)와 카운터를 다시 동기화합니다.

```
WINMGMT.EXE /RESYNCPERF
```

마지막으로 성능 로그 및 알림 서비스를 중지했다가 다시 시작합니다.

## 이 작업을 수행할 수 있는 사용자

WMI 쿼리 문제를 해결하려면 컴퓨터의 관리자이자 Resource Monitoring Tool 관리자여야 합니다.