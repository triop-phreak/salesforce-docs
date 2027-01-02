---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d1f440aa9a48abd1ed9bca6b136dc3b3583323ac24e4f1e17d5474037414ee41
title: 사이트 작업 모니터링
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_adminview_section.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_adminview_section.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 020ff9e3ddfacae08f17214e9726c65aea21ff39fced921e9a09b817b2b7e52d
description: Monitor site activity with administrative views and Admin Insights.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사이트 작업 모니터링

다음과 같이 미리 구축된 관리 뷰 및 데이터 원본을 사용하여 사이트 사용 현황 및 작업을 모니터링할 수 있습니다.

- **관리자 뷰:** 상태 페이지에서 액세스할 수 있는 내장된 대시보드 집합입니다. 사이트에서 발생하는 작업에 대한 정보를 거의 실시간으로 보여줍니다. 관리 뷰를 통해 사이트 작업을 볼 수는 있지만, 변경하거나 구독할 수는 없습니다.

- **관리자 인사이트:** 데이터 원본 및 스타터 통합 문서가 사이트의 관리자 인사이트 프로젝트에 게시됩니다. 데이터가 매일 업데이트되므로 이를 사용하여 조직의 사용자 지정 관리 대시보드를 작성할 수 있습니다.

보안 또는 사용자 지정 분석을 위해 데이터를 감사하려면 다음 추가 기능을 사용하여 tenant 및 site 이벤트 로그를 가져옵니다.

- **TCM(Tableau Cloud Manager) REST API:** 플랫폼 데이터 메서드는 tenant 및 site 이벤트 로그를 가져옵니다. Cloud 관리자 역할이 있는 사용자는 API를 호출할 수 있는 클라이언트를 사용하여 이러한 이벤트에 액세스할 수 있습니다. 더 자세한 내용은 TCM REST API 참조서의 [플랫폼 데이터](https://help.tableau.com/current/api/cloud-manager/ko-kr/docs/platform_data.html)를 참조하십시오.
- **작업 로그:** 작업 로그는 분석을 위해 site 이벤트 로그를 Amazon S3(Simple Storage Service) 버킷으로 보냅니다. 작업 로그를 사용하려면 AWS(Amazon Web Services) 계정, 데이터를 수신할 Amazon S3 버킷 및 AWS KMS(Key Management Service) 키가 있어야 합니다. 자세한 내용은 [작업 로그](https://help.tableau.com/current/online/ko-kr/activity_log_overview.htm)를 참조하십시오.

## 이 섹션의 다른 문서