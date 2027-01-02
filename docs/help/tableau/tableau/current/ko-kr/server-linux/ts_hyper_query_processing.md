---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 443c6cf5ac4ad4d98fc7ab74ce8a675a4e8885ef7c3a90c3a7d5a44d2775d467
title: Hyper 쿼리 처리(베타)
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/ts_hyper_query_processing.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/ts_hyper_query_processing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7cd3532f7bedfe55010581e83b03b7267ad1127017071cac45994ef0ec81472a
description: Understand and enable Hyper Query Processing (Beta) for the CDP connector.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Hyper 쿼리 처리(베타)

**참고:** Hyper 쿼리 처리는 베타 릴리스이므로 일반 릴리스 전에 이름이 변경될 수 있습니다.

이제 CDP(Customer Data Platform) 커넥터가 Hyper 쿼리 처리 엔진으로 구동됩니다. 이 엔진은 빠른 데이터 쿼리 처리를 통해 대화형 분석을 지원하고 데이터에 간편하게 연결할 수 있도록 하여 데이터를 빠르게 탐색할 수 있도록 합니다. Hyper 쿼리 처리 엔진은 Tableau에서 라이브 연결 및 Tableau 데이터 추출을 통해 Customer Data Platform 데이터를 쿼리할 때 쿼리 속도를 높여줍니다.

> [!IMPORTANT]
> 
> **베타 기능:** Hyper 쿼리 처리 베타 기능은 무료로 추가 기능을 제공합니다. 고객은 재량에 따라 이 서비스의 평가판에 참여할 수 있습니다. 베타 서비스 사용에는 해당하는 베타 서비스 약관([계약 및 약관](https://www.salesforce.com/company/legal/agreements/))이 적용됩니다.

## Tableau Server에서 Hyper 쿼리 처리 사용

Hyper 쿼리 처리를 사용하려면 다음 단계를 완료합니다.

1\. Salesforce CDP에 연결합니다.

2\. 화면의 지침에 따라 hyper jdbc 드라이버를 설치합니다.

`-Salesforce-cdp-hyper-beta-1.15.0.jar`를 사용하거나 [여기](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases)에서 .jar 파일을 다운로드합니다.

3\. 다운로드한 파일을 시스템에 따라 다음 디렉터리 경로로 이동합니다.

Windows - `C:\Program Files\Tableau\Drivers`

macOS - `/Users/[user]/Library/Tableau/Drivers`

4\. 드라이버를 올바른 경로로 이동한 후 다시 연결합니다. Customer Data Platform 커넥터를 Tableau Server에서 사용할 수 있습니다.

**참고:** Hyper 쿼리 처리 지원은 베타 릴리스입니다. Tableau Server에서 사용할 수 있습니다. Tableau Desktop 및 Tableau Online은 2022년 12월부터 지원됩니다. 이 날짜는 변경될 수 있습니다.

### 참고 항목

- Tableau 도움말: [Tableau Server를 Customer Data Platform에 연결](https://help.tableau.com/current/server-linux/ko-kr/config_oauth_sfdc_cdp.htm)
- Salesforce 도움말: [Customer Data Platform에서 Tableau 설정](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=ko_KR)
- Salesforce 도움말: [Tableau에서 Customer Data Platform 활성화](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5&language=ko_KR)
- Salesforce 도움말: [Tableau의 Customer Data Platform 데이터 사용](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=ko_KR)