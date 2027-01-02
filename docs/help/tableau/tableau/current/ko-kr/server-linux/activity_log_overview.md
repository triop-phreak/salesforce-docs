---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 83b0c6dc4feb88cc8da4b71fc070c834cb59a1dfdfe383e3f89465ea2a7e123b
title: 작업 로그
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/activity_log_overview.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 17e6db5c45a052fccb5cef22f463b23470842124bd1bf499b7f0b47457c54bea
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 작업 로그

Advanced Management가 적용된 Tableau Server를 사용하면 자세한 분석 및 감사를 위해 작업 로그 파일이 자동으로 기록됩니다.

이러한 로그를 통해 다음을 수행할 수 있습니다.

- **이벤트 데이터 보기 및 분석:**Tableau Server에 대한 상세 이벤트 데이터에 액세스하여 규정 준수 정보를 수집하고 사이트 전체의 작업을 추적할 수 있습니다.모든 이벤트에는 타임스탬프와 작업자 ID 그리고 관련 있는 경우 영향받는 콘텐츠 ID가 포함됩니다.
- **사용 권한 변경 사항 감사:** 사용자를 그룹에 추가하거나 제거하고, 프로젝트 간에 콘텐츠를 이동하고, 콘텐츠 사용 권한을 명시적으로 변경하는 등의 사용 권한 변경 사항을 추적하고 감사할 수 있습니다.이는 규정 준수를 위한 강력한 통제를 구현하는 데 필수적입니다.
- **관리자 뷰 보완:** 관리자 뷰를 통해 제공되는 정보를 강화하여 사이트 작업과 사용량 메트릭을 추적할 수 있습니다.Splunk나 Amazon EventBridge와 같은 모니터링 도구에 작업 로그 데이터를 통합하면 로그 필드를 쿼리하여 사용자가 수행한 마지막 10개 동작, 콘텐츠에서 마지막으로 이벤트를 수행한 사용자, 콘텐츠에서 수행한 마지막 동작과 같은 질문에 답할 수 있습니다.

## 작업 로그 이벤트 액세스

작업 로그 이벤트는 로컬 하드 드라이브의 `vizportal` 및 `vizqlserver` 폴더에 저장됩니다.기본적으로 폴더는 `/var/opt/tableau/tableau_server/data/tabsvc/logs/`에 있습니다.각 디렉터리 내에 배포 버전의 이벤트와 작업이 기록된 `<process name>-cepp-canonical-events_*.log`라는 파일이 있습니다.

작업 로그 이벤트의 전체 목록은 [작업 로그의 site 이벤트 유형 참조](https://help.tableau.com/current/server-linux/ko-kr/activity_log_schema.htm)를 참조하십시오.

## 이 섹션의 다른 문서