---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 71fc17b630df453926887c53e02230d72ef8a250b7438e681f423a50b535318b
title: Teradata Vantage Cloud용 아웃바운드 비공개 연결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/private_connect_setup_aws_teradata_cloud.md
canonical_url: https://help.tableau.com/current/online/ko-kr/private_connect_setup_aws_teradata_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1265740b17bbfb841c14e5ca6b8972de8c79483689ac4ea5c68ac0585664214c
description: Set up a private connection for Teradata Vantage Cloud in Tableau Cloud.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Teradata Vantage Cloud용 아웃바운드 비공개 연결

> [!WARNING]
> 
> 2025년 10월 14일 기준으로 Data Cloud의 브랜드가 Data 360으로 변경되었습니다. 전환하는 과정에서 응용 프로그램 및 설명서에서 Data Cloud를 언급한 내용이 나타날 수도 있습니다. 이름만 새롭게 변경될 뿐, 기능과 내용은 변경되지 않습니다.

이 항목에서는 데이터 공급자와 관련된 설정 정보를 다룹니다. 비공개 연결 설정에 대한 일반 정보는 [아웃바운드 비공개 연결](https://help.tableau.com/current/online/ko-kr/private_connect_setup_overview.htm)에서 참조하고, Tableau Cloud 끝점 설정에 대한 정보는 [아웃바운드 비공개 연결 설정: Tableau Cloud](https://help.tableau.com/current/online/ko-kr/private_connect_setup_tableau_cloud.htm)에서 참조하십시오.

## 필수 요건

1. Teradata Vantage Cloud 데이터베이스에 액세스할 수 있어야 합니다.
2. Teradata 관리자에게 연락할 수 있어야 합니다.
3. Tableau Cloud 사이트와 Teradata Vantage Cloud 데이터베이스가 동일한 AWS 지역에 있어야 합니다. Tableau Cloud 포드 및 연관된 지역이 포함된 테이블은 [Tableau Cloud의 IP 주소](https://help.tableau.com/current/online/ko-kr/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud)를 참조하십시오.
4. Teradata Cloud 관리자가 Teradata 설명서의 다음 섹션에 있는 단계를 수행했어야 합니다.

- [AWS에 PrivateLink 설정](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS)(허용 목록에 있는 계정에 추가할 계정 번호를 얻으려면 [데이터 공급자에 필요한 Tableau Cloud 정보](#Tableau)를 참조하십시오.)
- [AWS에 대한 끝점 만들기](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS/Create-Endpoints-for-AWS)

## 데이터 공급자에 필요한 Tableau Cloud 정보

IAM ARN은 AWS의 끝점 서비스에서 허용된 주체로 추가해야 합니다. Teradata 관리자에게는 AWS 지역에 대한 Tableau의 계정 번호도 필요합니다.

IAM ARN을 가져오려면 다음을 수행하십시오.

1. TCM(Tableau Cloud Manager)에 로그인합니다.
2. 설정으로 이동합니다.
3. 비공개 연결 탭을 선택합니다.
4. IAM 지역 및 ARN을 확장합니다.
5. Tableau Cloud 사이트의 지역을 찾습니다.
6. 동작(...) 메뉴에서 IAM ARN 복사를 선택합니다.

Tableau Cloud의 IAM ARN을 복사한 후 [끝점 서비스 구성](https://docs.aws.amazon.com/vpc/latest/privatelink/configure-endpoint-service.html#add-remove-permissions)의 지침에 따라 해당 ARN을 끝점 서비스에서 허용되는 주체로 허용합니다.

계정 번호를 얻으려면 다음을 수행합니다.

1. IAM ARN을 누구나 볼 수 있는 위치(예: 텍스트 편집기)에 붙여 넣습니다.
2. IAM ARN에서 계정 번호를 찾습니다. 이는 중간에 있는 일련의 숫자입니다. 예를 들면 다음과 같습니다.

- ARN: `arn:aws:iam::012345678910:role/tab-private-connect`
- 계정 번호: `012345678910`

Teradata 관리자에게 계정 번호를 제공합니다.

## Tableau Cloud에 필요한 데이터 공급자 정보

Teradata Cloud 관리자가 필수 요건 섹션의 단계를 수행한 후 끝점 주소를 제공할 수 있습니다. Tableau Cloud의 비공개 연결 만들기 대화 상자에서 끝점 주소를 끝점 서비스 이름으로 사용하십시오.