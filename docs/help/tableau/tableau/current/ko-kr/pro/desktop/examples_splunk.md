---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bab9ba57b9b2ed6bf6db1532cdd9f00175f6058c21ba46f511b75538cae12959
title: Splunk(사용 중지)
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_splunk.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_splunk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: acff88792140b2a3335a1f46df1b4642ef05be09bf63aad7c8c739f22127717b
description: Connect Tableau to Splunk data using the ODBC connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Splunk(사용 중지)

**참고:** Splunk 커넥터는 사용 중지되었습니다.이 커넥터 대신 [Tableau Exchange의 Splunk JDBC 커넥터](https://exchange.tableau.com/ko-kr/products/931 "Tableau Exchange의 Splunk JDBC 커넥터에 대한 정보 링크")를 사용하는 것이 좋습니다.Exchange 페이지의 지침에 따라 Splunk 커넥터를 사용하여 연결합니다.

**참고:** Splunk ODBC 커넥터는 Splunk Enterprise 6과 호환됩니다.

한 가지 예외가 있지만, Splunk 데이터와 다른 데이터베이스(또는 파일)의 데이터 간에서 교차 데이터베이스 조인을 만들 수 있습니다.Tableau 데이터 원본에 새 연결을 추가한 후 왼쪽 패널에서 테이블을 두 번 클릭하여 해당 테이블을 캔버스에 추가해야 합니다.교차 데이터베이스 조인을 만들 때에는 일반적인 방식대로 테이블을 왼쪽 패널에서 캔버스로 끌어올 수 없습니다.교차 데이터베이스 조인에 대한 자세한 내용은 [데이터 조인](https://help.tableau.com/current/pro/desktop/ko-kr/joining_tables.htm#integration)을 참조하십시오.

참고: Splunk 테이블 간에서 교차 데이터베이스 조인을 만드는 것은 지원되지 않습니다.Splunk 테이블 간에서 교차 데이터베이스 조인을 만들면 Tableau 데이터 원본에서 마지막 Splunk 연결을 제외한 모든 연결이 사라집니다.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.