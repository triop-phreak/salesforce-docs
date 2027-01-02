---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 22043cc257eef8060746fc4beb862327157254fa9df6fc9e3adf34555f244cc7
title: Google 애널리틱스
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_googleanalytics.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_googleanalytics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 41fafc4a9ed94a0585308e7b0a5260838862a41dac344a8eb8457ca68099c823
description: Connect Tableau to Google Analytics (Universal Analytics) and set up the data source.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Google 애널리틱스

**참고:** Tableau는 Google API에서 다른 앱으로 정보를 사용하거나 전송할 때 [Google의 API 서비스 사용자 데이터 정책](https://developers.google.com/terms/api-services-user-data-policy) 및 사용 제한 요구 사항을 준수합니다.

이 문서에서는 Tableau를 Google 애널리틱스(GA)에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다.

**참고:** Google 애널리틱스 4 속성은 지원되지 않습니다.

## 시작하기 전에

시작하기 전에 다음과 같은 연결 정보를 수집하십시오.

- GA 이메일 주소 및 암호

## 권장 사항

### 회사의 IT 정책을 사용하도록 사용자 지정 OAuth 클라이언트 설정

사용자 지정 OAuth 클라이언트를 사용하면 자체 IT 정책에 따라 OAuth 구성을 완전히 제어할 수 있습니다. 자체 OAuth 클라이언트를 사용하는 옵션을 통해 관리자는 Tableau 해제 주기와 Tableau의 OAuth 클라이언트 순환 일정 관리 업무에서 해방됩니다. 자체 OAuth 클라이언트를 구성하는 방법에 대한 자세한 내용은 [사이트에 대해 사용자 지정 OAuth 구성](https://help.tableau.com/current/server/ko-kr/config_oauth_google.htm#custom)을 참조하십시오.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 연결에서 Google 애널리틱스를 선택합니다. 데이터 연결의 전체 목록을 보려면 서버에 연결 아래에서 자세히를 선택합니다. 기본 브라우저에서 열리는 탭에서 다음을 수행합니다.

1. 이메일이나 전화를 사용하여 GA에 로그인하고 다음을 선택하여 암호를 입력합니다.

![이메일이나 전화 번호를 입력할 수 있는 필드가 있는 Google 애널리틱스 로그인 화면입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/example_googleanalytics2.png)

3. Tableau Desktop이 GA 데이터에 액세스할 수 있도록 허용을 선택합니다.
4. 브라우저 창을 닫으라는 알림이 나타나면 창을 닫습니다.

3. 데이터 원본 페이지에서 다음을 수행합니다.

1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
2. 데이터 원본 페이지의 맨 위에서 다음 단계를 수행하여 연결을 완료합니다.
    
    1. 1단계 - 드롭다운 메뉴를 사용하여 계정, 속성 및 프로필을 선택합니다.
    2. 2단계 – 날짜 범위 및 세그먼트에 대한 필터를 선택합니다.
        
        - 날짜 범위에서 미리 정의된 날짜 범위 중 하나를 선택하거나 특정 날짜를 선택할 수 있습니다. 날짜 범위를 선택한 경우 GA에서는 이전의 전체 날짜에 대해서만 전체 데이터를 제공할 수 있습니다. 예를 들어 최근 30일을 선택한 경우 어제부터 이전 30일 동안의 데이터가 검색됩니다.
        - 세그먼트에서 데이터를 필터링할 세그먼트를 선택합니다. 세그먼트는 GA 연결에 대해 설정할 수 있는 사전 설정 필터입니다. 기본 세그먼트는 Google에 의해 정의되며, 사용자 지정 세그먼트는 GA 웹 사이트의 사용자에 의해 정의됩니다. 또한 세그먼트를 사용하면 세그먼트에 정의된 대로 데이터를 필터링하여 샘플링을 방지할 수 있습니다. 예를 들어 세그먼트를 사용하면 태블릿 등의 특정 플랫폼이나 Google 같은 특정 검색 엔진에 대한 결과를 얻을 수 있습니다.
    3. **참고:** GA는 쿼리에 반환되는 데이터 양을 제한합니다. GA가 한 번의 쿼리에서 허용하는 것보다 많은 데이터를 검색하려고 시도하는 경우 GA는 샘플 데이터를 대신 반환합니다. Tableau는 GA 쿼리가 샘플 데이터를 반환할 수 있음을 감지하면 Tableau는 쿼리 제한을 우회하여 모든 데이터를 반환하려 합니다. 자세한 내용은 아래의 [모든 데이터와 쿼리에서 반환된 샘플 데이터](#Return)를 참조하십시오.  
        
        3단계 – 차원 추가 및 측정값 추가 드롭다운 메뉴를 사용하여 차원 및 측정값을 추가하거나 측정값 그룹 선택 드롭다운 메뉴에서 미리 정의된 측정값 집합을 선택합니다. 일부 차원과 측정값은 함께 사용할 수 없습니다. 자세한 내용은 Google 개발자 웹 사이트에서 [차원 및 메트릭 참조(영문)](https://developers.google.com/analytics/devguides/reporting/core/dimsmets)를 참조하십시오.
3. 시트 탭을 선택하여 분석을 시작합니다. 시트 탭을 선택하면 Tableau에서 추출을 생성하고 데이터를 가져옵니다. Tableau Desktop는 Google 애널리틱스에 대한 추출만 지원합니다. 추출 항목을 새로 고침하여 데이터를 업데이트할 수 있습니다. 자세한 내용은 [데이터 추출](https://help.tableau.com/current/pro/desktop/ko-kr/extracting_data.htm)을 참조하십시오.

## 모든 데이터와 쿼리에서 반환된 샘플 데이터

GA는 쿼리에서 반환된 데이터 양을 제한하고 샘플 데이터를 대신 제공합니다. 샘플 데이터는 전체 데이터에서 일부 선택된 무작위 데이터입니다. 샘플 데이터를 대상으로 분석을 수행하면 중요한 이상값이 누락되고 집계가 부정확해질 수 있습니다. Tableau는 쿼리에서 반환되는 데이터가 샘플 데이터임을 감지하면 기본적으로 Tableau는 모든 데이터를 반환할 수 있도록 원래 쿼리로부터 여러 쿼리를 만들어 쿼리 결과를 결합합니다.

Tableau가 모든 데이터를 반환하는 경우 다음 메시지가 표시됩니다.

![샘플링된 데이터를 포함한 쿼리 반환 결과입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ga_alldata_queryreturns.png)

쿼리 결과가 쿼리 제한의 경계를 벗어나지 않는 경우 GA는 샘플 데이터를 반환하지 않으며 위 메시지도 표시되지 않습니다.

#### 모든 데이터 반환 관련 문제 해결

쿼리가 계속해서 샘플 데이터를 반환하면 다음을 고려하십시오.

- **필요한 컨텍스트 변수 누락** - Google 애널리틱스 4 속성은 지원되지 않습니다.
- **날짜 차원 누락** – 모든 데이터를 반환하려면 쿼리에 날짜 차원을 사용해야 합니다.
- **너무 많은 데이터** – 쿼리에 너무 많은 데이터가 포함되었을 수 있습니다. 날짜 범위를 줄이십시오. 최소 날짜 범위는 1일입니다.
- **집계할 수 없는 차원 및 측정값** – 일부 차원 및 측정값은 여러 쿼리로 분리될 수 없습니다. 쿼리에서 문제가 있다고 의심되는 차원 또는 측정값이 있는 경우 모든 데이터 단추 위로 마우스오버하면 쿼리에서 제거할 차원 또는 측정값을 보여주는 도구 설명이 표시됩니다.
- **레거시 통합 문서** – Tableau Desktop 9.1 이하 버전에서 만든 통합 문서는 모든 데이터를 반환하지 못합니다. 레거시 통합 문서를 Tableau Desktop 9.2 이상에서 열고 통합 문서를 저장합니다.

#### 샘플 데이터 반환

경우에 따라 통합 문서 성능이 중요하거나 Tableau의 기본 쿼리 프로세스에서 지원하지 않는 특정 차원 및 측정값을 쿼리에 사용하려면 샘플 데이터를 대신 사용하면 됩니다. 샘플 데이터를 반환하려면 샘플 데이터 단추를 선택합니다.

![샘플링된 데이터를 포함한 쿼리 반환 결과입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ga_all_to_sampled.png)

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.

[Google 애널리틱스를 최대한 활용하기 위한 5가지 도움말](https://www.tableau.com/ko-kr/learn/whitepapers/5-tips-get-more-google-analytics) - Tableau 백서를 읽어 보십시오(등록 또는 로그인 필요).