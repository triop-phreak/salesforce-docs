---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 82741eb72af6003ffd3b5e69c522f06488c7efb2ed3d80fc22a5e49519396aee
title: Heroku Postgres용 아웃바운드 비공개 연결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/private_connect_setup_aws_heroku.md
canonical_url: https://help.tableau.com/current/online/ko-kr/private_connect_setup_aws_heroku.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f418f6fa901a27063adef72a9f94998217c68eafa00c3d621f7a6665e5169e8
description: Set up a private connection for Heroku Postgres in Tableau Cloud.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Heroku Postgres용 아웃바운드 비공개 연결

이 항목에서는 데이터 공급자와 관련된 설정 정보를 다룹니다. 비공개 연결 설정에 대한 일반 정보는 [아웃바운드 비공개 연결](https://help.tableau.com/current/online/ko-kr/private_connect_setup_overview.htm)에서 참조하고, Tableau Cloud 끝점 설정에 대한 정보는 [아웃바운드 비공개 연결 설정: Tableau Cloud](https://help.tableau.com/current/online/ko-kr/private_connect_setup_tableau_cloud.htm)에서 참조하십시오.

참고: Heroku Postgres 전용 웹 작성 커넥터는 없습니다. Heroku Postgres에 연결하려는 최종 사용자는 표준 Postgres 커넥터를 통해 비공개 연결의 연결 주소를 사용하면 됩니다.

## 필수 요건

1. Heroku Postgres 데이터베이스가 연결된 Private Space 또는 Shield Private Space에서 Heroku 앱이 실행되고 있어야 합니다.
2. Tableau Cloud 사이트와 Heroku Postgres 데이터베이스는 동일한 AWS 지역에 있어야 합니다. Tableau Cloud 포드 및 연관된 지역이 포함된 테이블은 [Tableau Cloud의 IP 주소](https://help.tableau.com/current/online/ko-kr/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud)를 참조하십시오.
3. Heroku Postgres 끝점이 프로비저닝되어 있어야 합니다. [Heroku Postgres 끝점 프로비저닝(영문)](https://devcenter.heroku.com/articles/heroku-postgres-via-privatelink#provisioning-the-heroku-endpoint)의 1~3단계를 참조하십시오.

## 데이터 공급자에 필요한 Tableau Cloud 정보

Heroku Postgres 끝점을 프로비저닝하는 데 필요한 계정 번호를 가져오려면 다음을 수행합니다.

1. TCM(Tableau Cloud Manager)에 로그인합니다.
2. 설정으로 이동합니다.
3. 비공개 연결 탭을 선택합니다.
4. IAM 지역 및 ARN을 확장합니다.
5. Tableau Cloud 사이트의 지역을 찾습니다.
6. IAM ARN 열에서 _오직_ ARN의 계정 번호와 리소스 정보만 복사합니다. 예를 들어 전체 ARN이 `arn:aws:iam::012345678910:role/tab-private-connect`인 경우 `012345678910:role/tab-private-connect`를 복사합니다.

## Tableau Cloud에 필요한 데이터 공급자 정보

Tableau Cloud의 비공개 연결 만들기 대화 상자에 필요한 끝점 서비스 이름을 확인하려면 [4단계: 끝점의 서비스 이름 가져오기(영문)](https://devcenter.heroku.com/articles/heroku-postgres-via-privatelink#step-4-obtain-your-endpoint-s-service-name)를 참조하십시오(Heroku의 도움말 항목 'PrivateLink를 통해 Private 또는 Shield Space에서 Heroku Postgres에 연결'에 위치함).