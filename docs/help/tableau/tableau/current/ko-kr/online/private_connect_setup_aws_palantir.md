---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ccbf1ef2d1542deebf87583a45b008432d52faf84a2d0e2c345bee4c3efdcaf3
title: Palantir용 아웃바운드 비공개 연결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/private_connect_setup_aws_palantir.md
canonical_url: https://help.tableau.com/current/online/ko-kr/private_connect_setup_aws_palantir.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c4ea2236590832d8b802470615bf1784407416ea2cf0059f1e0054d90e36a88
description: Set up a private connection for Palantir in Tableau Cloud.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Palantir용 아웃바운드 비공개 연결

이 항목에서는 데이터 공급자와 관련된 설정 정보를 다룹니다. 비공개 연결 설정에 대한 일반 정보는 [아웃바운드 비공개 연결](https://help.tableau.com/current/online/ko-kr/private_connect_setup_overview.htm)에서 참조하고, Tableau Cloud 끝점 설정에 대한 정보는 [아웃바운드 비공개 연결 설정: Tableau Cloud](https://help.tableau.com/current/online/ko-kr/private_connect_setup_tableau_cloud.htm)에서 참조하십시오.

## 필수 요건

- Palantir 구성 작업을 위해 **Palantir 담당자에게 연락**할 수 있어야 합니다.
- **Palantir에 사용자 지정 도메인이 있어야 합니다.** 자세한 내용은 Palantir 담당자에게 사용자 지정 도메인을 얻는 방법에 대해 문의하고 Palantir 설명서: [도메인 및 인증서 구성(영문)](https://www.palantir.com/docs/foundry/administration/configure-domains-and-certificates)을 참조하십시오.
- **Tableau Cloud에서 사용자 지정 도메인 라우팅을 구성해야 합니다.** 사용자 지정 도메인 라우팅을 시작하려면 이전 필수 요건인 사용자 지정 도메인을 Tableau 고객 성공 관리자에게 제공하십시오. Tableau 측 설정은 제품 릴리스 일정에 따라 다르며 다음 릴리스가 언제 수행되는지에 따라 2주에서 8주가 소요됩니다.

## 데이터 공급자에 필요한 Tableau Cloud 정보

Palantir 측의 비공개 연결 설정은 Palantir 담당자가 처리합니다. IAM ARN 및 Tableau AWS 계정 번호를 알아야 하며, Palantir에서 이를 허용 목록에 추가해야 합니다. 필수 요건에서 설정한 사용자 지정 도메인도 필요합니다.

### IAM ARN

IAM ARN을 가져오려면 다음을 수행하십시오.

1. TCM(Tableau Cloud Manager)에 로그인합니다.
2. 설정으로 이동합니다.
3. 비공개 연결 탭을 선택합니다.
4. IAM 지역 및 ARN을 확장합니다.
5. Tableau Cloud 사이트의 지역을 찾습니다.
6. 동작(...) 메뉴에서 IAM ARN 복사를 선택합니다.

### 계정 번호

Palantir는 특정 AWS 계정 번호를 연결할 수 있도록 허용해야 합니다. 참고로, IAM ARN의 계정 번호가 아닙니다. Tableau 고객 성공 관리자에게 문의하여 이 계정 번호를 받으십시오.

## Tableau Cloud에 필요한 데이터 공급자 정보

Palantir 측에서 설정이 완료되면 Palantir 담당자가 끝점 주소를 제공합니다. Tableau Cloud의 비공개 연결 만들기 대화 상자에서 끝점 주소를 끝점 서비스 이름으로 사용하십시오. 자세한 내용은 [아웃바운드 비공개 연결 설정: Tableau Cloud](https://help.tableau.com/current/online/ko-kr/private_connect_setup_tableau_cloud.htm)를 참조하십시오.