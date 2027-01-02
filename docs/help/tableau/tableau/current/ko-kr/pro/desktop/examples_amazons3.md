---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c597c741d62eec11454a32e42c278222b2b9dcfc764b76f42ec557e365035036
title: Amazon S3
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_amazons3.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_amazons3.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ba55a4f7cfa4007a298a85e2eaad6f50fe9977bb734c1c9444a4c5365cddc23
description: Connect Tableau to the driverless Amazon S3 connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Amazon S3

이 문서에서는 Tableau를 드라이버 없이 Amazon S3 커넥터 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다.

## 시작하기 전에

시작하기 전에 다음 연결 정보를 수집하십시오.

- S3 버킷의 AWS 리전
- S3 버킷 이름.
- S3 버킷의 AWS IAM 액세스 키(키 ID 및 비밀 액세스 키).

### 사용 권한

AWS IAM 사용자에 S3 버킷에 대한 읽기 권한이 있는지 확인하십시오.

### 권장 사항

다음 권장 사항은 성능 향상에 도움이 될 수 있습니다.

- EC2 인스턴스에 설치된 Tableau Server이거나 Tableau Cloud를 사용하는 경우처럼 클라이언트를 AWS 환경에서 실행합니다.
- 동일한 지역 액세스는 타 지역 버킷 지원보다 더 나은 성능을 제공합니다. 타 지역 버킷의 경우 데이터 송신 요금으로 인해 추가 비용이 발생할 수도 있습니다.

### 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 **연결** 아래의 **추가** **커넥터** 목록에서 **Amazon S3**를 선택합니다.
2. **설치 후 Tableau 다시 시작**을 선택하여 커넥터를 설치합니다.
3. Tableau가 다시 시작되면 **연결**로 이동한 다음 설치된 커넥터 목록에서 **Amazon S3**를 선택합니다.
4. 버킷 리전, 버킷 이름, 액세스 키 ID 및 비밀 액세스 키를 입력합니다.
5. **로그인**을 선택합니다.
6. 버킷의 콘텐츠에서 연결하려는 파일을 선택합니다.
7. **연결**을 선택합니다.

### 데이터 원본 설정

데이터 원본을 설정하려면 다음 단계를 완료하십시오.

1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택합니다.
2. Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다.
3. 연결하려는 하나 이상의 파일을 왼쪽 패널에서 캔버스로 끌어옵니다.
4. 분석을 시작하려면 시트 1 탭을 선택합니다.

### 데이터 유니온

S3 버킷에서 파일을 유니온할 수 있습니다. 유니온에 대한 자세한 내용은 [데이터 유니온](https://help.tableau.com/current/pro/desktop/ko-kr/union.htm)을 참조하십시오.

**와일드카드 유니온**

하위 폴더에 파일이 있는 와일드카드 유니온을 수행하려면 루트 폴더나 버킷에 하위 폴더 내 파일 구조와 일치하는 파일이 병합 대상에 적어도 하나 이상 포함되어 있어야 합니다. 이 파일은 유니온을 만들 때 연결하는 첫 번째 파일입니다.

와일드카드 유니온은 CSV 파일에서 작동하지만 Excel 파일에서는 지원되지 않습니다.

### 알려진 문제와 제한 사항

다음 섹션에는 Amazon S3 커넥터를 사용할 때 성공 여부에 영향을 줄 수 있는 알려진 문제 및 제한 사항이 나와 있습니다.

**참고:** 이 커넥터는 현재 Tableau Prep 웹 작성 또는 가상 연결에서 지원되지 않습니다.

**인증 관련 알려진 문제와 제한 사항**

- 세션 토큰이 없는 Amazon IAM 사용자 암호 키/액세스 키 인증만 지원됩니다.

**게시 관련 알려진 문제와 제한 사항**

- 통합 문서 및 데이터 원본은 '내장된 비밀번호' 인증 옵션을 사용하여 게시해야 합니다. '사용자에게 확인'은 현재 지원되지 않습니다.

**유니온 관련 알려진 문제와 제한 사항**

- Tableau Desktop만 와일드카드 유니온을 지원합니다.
- 웹 작성은 사용자 지정 수동 유니온(파일 끌기)만 지원합니다.
- 와일드카드 유니온은 Excel 파일을 지원하지 않습니다.

**파일 유형 관련 알려진 문제 및 제한 사항**

- 현재 Parquet, .csv, 압축 .gz 및 Excel 파일이 지원됩니다.
- 모든 데이터는 설계에 따라 문자열 형식으로 가져옵니다.
- UTF-8 인코딩만 지원됩니다.
- 단일 연결에서 여러 파일 형식을 유니온하거나 조인할 수 없습니다(예: Parquet 및 .csv를 함께 유니온 불가).
- 현재 쉼표로 구분된 .csv 파일만 지원됩니다.
- 파일 크기 제한은 15gb입니다.
- 조인이나 유니온의 누적 결과 집합은 15gb를 초과할 수 없습니다.
- Excel 파일은 현재 커넥터에서 Excel 파일 구문 분석기의 성능 문제로 인해 최대 100MB를 초과할 수 없습니다.

**추가 Parquet 파일 관련 알려진 문제 및 제한 사항**

- Parquet 파일은 [Hyper API 설명서](https://tableau.github.io/hyper-db/docs/sql/external/formats/#external-format-parquet)에서 설명하는 형식이어야 합니다.
- 중첩된 열은 지원되지 않으며 그에 따라 중첩된 유형의 MAP 및 LIST도 지원되지 않습니다.
- BSON, UUID 및 ENUM 유형은 지원되지 않습니다.
- 논리적 또는 변환된 유형이 없는 물리적 유형의 FIXED\_LEN\_BYTE\_ARRAY는 지원되지 않습니다.
- DECIMAL 유형은 최대 8바이트(18자리 십진수)까지만 지원됩니다. 18자리 이상의 십진수가 필요한 경우 배정밀도 사용을 고려하십시오.
- TIME\_MILLIS 및 TIME\_NANOS 유형은 지원되지 않습니다. 대신 TIME\_MICROS를 사용하는 것이 좋습니다.
- 사용 중단된 BIT\_PACKED 인코딩은 지원되지 않습니다. 이 인코딩은 5년 이상 사용 중단되었으므로 최근 Parquet 파일에 이 인코딩을 사용하지 않아야 합니다.
- DELTA\_LENGTH\_BYTE\_ARRAY 인코딩 및 최신 BYTE\_STREAM\_SPLIT 인코딩은 어떤 라이브러리에서도 작성되지 않았으므로 지원되지 않습니다.
- 지원되는 압축은 SNAPPY, GZIP, ZSTD 및 LZ4\_RAW입니다.

**중국 지역의 데이터에 연결**

Amazon S3 커넥터 버전 2.1.4부터 AWS 중국 지역의 데이터에 연결할 수 있지만 다음과 같은 제한이 있습니다.

- Tableau Desktop, Tableau Server 및 Tableau Cloud에서는 제한 없이 Excel 파일에 연결할 수 있습니다.
- Tableau Desktop 및 Tableau Cloud에서는 CSV 및 parquet 파일에 액세스할 수 없습니다.
- 다음 TSM 명령을 사용하여 CSV 및 parquet 파일에 액세스하도록 Tableau Server를 구성할 수 있습니다.
    
    tsm configuration set -k hyper.external\_allow\_custom\_endpoints -v 1 --force-keys

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.

- [Amazon Redshift 및 Tableau 소프트웨어 배포를 최적화하여 성능 개선(영문)](https://www.tableau.com/ko-kr/asset/optimize-tableau-amazon-redshift-deployment-whitepaper) - Tableau 백서(등록 또는 로그인 필요)
- [Amazon Redshift를 사용한 빅 데이터 분석 탐색(영문)](https://www.tableau.com/ko-kr/learn/webinars/webinar-explore-big-data-analytics-amazon-redshift) - Tableau 웨비나 녹화본(등록 또는 로그인 필요)