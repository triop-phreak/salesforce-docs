---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2cebeccf1c5ca1dc2e9f0f6e44908128dd1930ca8f42d294016efa078aabbefa
title: 통합 문서를 게시할 때 추출 새로 고침 예약
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/publish_workbooks_schedules.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/publish_workbooks_schedules.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d9b810c2fe2c0cd54abde0711d68ee263dce6f89e3a140ecf386200c809f596
description: Schedule extract refreshes when publishing a workbook that uses extracts.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 통합 문서를 게시할 때 추출 새로 고침 예약

추출에 연결하는 통합 문서를 게시하는 경우 추출의 업데이트(새로 고침)에 대한 예약을 설정하여 통합 문서의 뷰를 항상 최신 상태로 유지할 수 있습니다.

추출 새로 고침 일정을 설정하고 관리하는 방법은 게시한 위치와 원래 데이터 유형에 따라 달라집니다.

- **Tableau Server**에 게시하는 경우 일정은 서버에서 실행되고 관리됩니다.
- **Tableau Cloud**에 게시하는 경우:
    
    - 클라우드 데이터(Google Analytics 또는 Salesforce)의 추출인 경우 일정은 Tableau Cloud에서 실행되고 관리됩니다.
    - 온-프레미스 또는 웹 데이터 커넥터(WDC) 데이터의 추출인 경우 Tableau Bridge를 사용하여 새로 고침 일정을 설정하고 관리합니다.

**참고:** 대부분의 조직에서는 서버 콘텐츠 관리자 또는 관리자가 모든 새로 고침 일정을 관리합니다. 게시 전에 관리자를 통해 이러한 일정에 대한 지침이 있는지 확인하는 것이 좋습니다.

## 콘텐츠를 게시할 때 일정 설정

게시 프로세스 중에 게시 단추를 클릭하면 데이터 유형 및 게시 대상에 해당하는 일정 예약 옵션이 나타납니다.

다중 연결 데이터 원본을 게시하는 경우 데이터 원본의 각 추출 연결에 대한 새로 고침 일정을 설정해야 합니다.

로그인이 필요한 데이터베이스 연결과 함께 새로 고침 일정을 사용하려면 데이터베이스 사용자의 자격 증명을 연결과 함께 저장(내장)해야 합니다. 자세한 내용은 [게시된 데이터 액세스를 위한 자격 증명 설정](https://help.tableau.com/current/public/desktop/ko-kr/publishing_sharing_authentication.htm)을 참조하십시오.

**Tableau Cloud에서 게시 및 새로 고침** 

Tableau Cloud에 게시하는 데이터의 유형별 새로 고침에 대한 자세한 내용은 [데이터를 최신으로 유지](https://help.tableau.com/current/online/ko-kr/help.htm#to_keep_data_fresh.htm)를 참조하십시오. 다음은 숙지해야 할 사항에 대한 예입니다.

- 통합 문서가 클라우드 데이터에 연결하는 경우 Tableau Cloud를 클라우드 공급자의 인증된 목록(허용 목록)에 추가합니다. 사이트 위치에 대한 IP 주소 범위는 [Tableau Cloud에 게시된 데이터에 대한 액세스 권한 부여](https://help.tableau.com/current/public/desktop/ko-kr/publish_tableau_online_ip_authorization.htm)에 나와 있습니다.
- 데이터 원본 또는 통합 문서가 온-프레미스 데이터에 연결되는 경우 게시 프로세스 중에 Tableau Bridge가 시작됩니다.
    
    Tableau Bridge는 표준 데이터베이스 인증을 지원하며 OAuth를 통해 연결하는 데이터를 새로 고칠 수 없습니다. 자세한 내용은 [Tableau Bridge를 사용하여 데이터 새로 고침 옵션 확장](https://help.tableau.com/current/online/ko-kr/help.htm#to_sync_local_data.htm)을 참조하십시오.
- 다중 연결 데이터 원본을 Tableau Cloud에 게시할 때 Tableau Bridge를 사용하여 새로 고쳐야 하는 연결이 있는 경우 Bridge를 사용해 데이터 원본의 _모든_ 연결을 새로 고쳐야 합니다.
    
    예를 들어 클라우드에서 호스팅되는 MySQL 데이터에 대한 추출 연결과 온-프레미스 SQL Server 데이터베이스에 대한 라이브 연결을 사용하여 데이터 원본을 게시한다고 가정합니다. Tableau Cloud는 호스팅되는 MySQL 데이터의 새로 고침을 지원하지만 이 경우에는 SQL Server와 MySQL 연결을 Bridge 클라이언트를 사용하여 새로 고쳐야 합니다.
    
    데이터 원본에서 라이브 연결과 추출 연결을 동시에 사용하는 방법에 대한 자세한 내용은 [다중 연결 데이터 원본 작업 관련 정보](https://help.tableau.com/current/pro/desktop/ko-kr/joining_tables.html%23aboutmulticonnection)를 참조하십시오.

### 웹 데이터 커넥터 추출 새로 고침

WDC(웹 데이터 커넥터) 데이터 원본이 포함된 통합 문서를 게시하는 경우 새로 고침 일정을 설정하기 전에 웹 데이터 커넥터를 Tableau Server로 _가져와야_ 합니다. 이 작업은 Tableau Server에서만 수행할 수 있습니다. 자세한 내용은 Tableau Server 도움말에서 [Tableau Server의 웹 데이터 커넥터](https://help.tableau.com/current/server/ko-kr/help.htm#datasource_wdc.htm#refreshing_extracts)를 참조하십시오.

Tableau Cloud에 게시된 웹 데이터 커넥터 데이터 원본을 새로 고치는 방법에 대한 자세한 내용은 Tableau Cloud 도움말에서 [Tableau Bridge를 사용하여 데이터 새로 고침 옵션 확장](https://help.tableau.com/current/online/ko-kr/help.htm#to_sync_local_data.htm)을 참조하십시오.