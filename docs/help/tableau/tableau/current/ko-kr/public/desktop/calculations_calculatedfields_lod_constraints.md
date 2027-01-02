---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2e024cd63ee8da3d2cadb0f6774ebf46b0529029a2b78feed5bfcb0565044c04
title: 세부 수준 식의 데이터 원본 제약 조건
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/calculations_calculatedfields_lod_constraints.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/calculations_calculatedfields_lod_constraints.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d8ebb07881e77be8576e7dcd4e4a99e5d00d0c930c6f0cdb3debd6b0e10d1b50
description: Understand data source constraints and version limits for Level of Detail expressions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 세부 수준 식의 데이터 원본 제약 조건

일부 데이터 원본의 경우 최신 버전만 세부 수준 식을 지원합니다. 일부 데이터 원본은 세부 수준 식을 전혀 지원하지 않습니다.

또한 일부 데이터 원본에는 복잡성에 제한이 있습니다. Tableau에서는 이러한 데이터베이스에 대해 계산을 비활성화하지 않지만 계산이 지나치게 복잡해지면 쿼리 오류가 발생할 수 있습니다.

<table class="table--stripes"><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>데이터 원본</b></td><td class="BodyD-Column1-Body1"><b>지원</b></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Amazon EMR Hadoop Hive</td><td class="BodyD-Column1-Body1">Hive 0.13 이상에서 지원됩니다.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Aster Database</td><td class="BodyD-Column1-Body1">버전 4.5 이상에서 지원됩니다.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Cloudera Hadoop</td><td class="BodyD-Column1-Body2">Hive 0.13 이상에서 지원됩니다.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Cloudera Impala</td><td class="BodyD-Column1-Body1">Impala 1.2.2 이상에서 지원됩니다.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">큐브(다차원 데이터 원본)</td><td class="BodyD-Column1-Body2">지원되지 않습니다.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">DataStax Enterprise</td><td class="BodyD-Column1-Body1">지원되지 않습니다.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Firebird</td><td class="BodyD-Column1-Body1">버전 2.0 이상에서 지원됩니다.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">일반 ODBC</td><td class="BodyD-Column1-Body2">제한적입니다. 특정 데이터 원본에 따라 다릅니다.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Google Big Query</td><td class="BodyD-Column1-Body1">표준 SQL에서 지원되며 레거시 SQL에서는 지원되지 않습니다.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Hortonworks Hadoop Hive</td><td class="BodyD-Column1-Body2"><p>Hive 0.13 이상에서 지원됩니다.</p><p>HIVE 버전 1.1에서 교차 조인을 생성하는 세부 수준 식은 신뢰할 수 없습니다.</p><p>조인 기준이 되는 명시적인 필드가 없는 경우 교차 조인이 발생합니다. 예를 들어 세부 수준 식 <code>{fixed [Product Type] : sum(sales)}</code>에서 뷰에 [<span class="uicontrol">Ship Mode</span>] 차원 하나만 포함된 경우 Tableau가 교차 조인을 생성합니다. 교차 조인은 첫 번째 테이블의 각 행을 두 번째 테이블의 각 행과 조합하여 행을 생성합니다.</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">IBM DB2</td><td class="BodyD-Column1-Body2">버전 8.1 이상에서 지원됩니다.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">MarkLogic</td><td class="BodyD-Column1-Body1">버전 7.0 이상에서 지원됩니다.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Microsoft Access</td><td class="BodyD-Column1-Body2">지원되지 않습니다.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Microsoft Jet 기반 연결(Microsoft Excel, Microsoft Access 및 텍스트에 대한 레거시 커넥터)</td><td class="BodyD-Column1-Body1">지원되지 않습니다.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Microsoft SQL Server</td><td class="BodyD-Column1-Body2">SQL Server 2005 이상에서 지원됩니다.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Mongo DB</td><td class="BodyD-Column1-Body2">지원되지 않습니다.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">IBM PDA (Netezza)</td><td class="BodyD-Column1-Body2">버전 7.0 이상에서 지원됩니다.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Oracle</td><td class="BodyD-Column1-Body1">버전 9i 이상에서 지원됩니다.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Actian Matrix(ParAccel)</td><td class="BodyD-Column1-Body2">버전 3.1 이상에서 지원됩니다.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Pivotal Greenplum</td><td class="BodyD-Column1-Body1">버전 3.1 이상에서 지원됩니다.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">PostgreSQL</td><td class="BodyD-Column1-Body2">버전 7 이상에서 지원됩니다.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">SAP Sybase IQ</td><td class="BodyD-Column1-Body2">버전 15.1 이상에서 지원됩니다.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Splunk</td><td class="BodyD-Column1-Body2">지원되지 않습니다.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Vertica</td><td class="BodyD-Column1-Body1">버전 6.1 이상에서 지원됩니다.</td></tr></tbody></table>