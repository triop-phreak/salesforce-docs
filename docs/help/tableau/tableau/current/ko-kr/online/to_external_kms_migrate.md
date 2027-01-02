---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a68cbeb2eb0377654bbe120935c29d17f9d7dc89b9d5057a35f01c0e34203af1
title: 고객 관리형 암호화 키에서 외부 KMS로 마이그레이션
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_external_kms_migrate.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_external_kms_migrate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d96fad5878b0fc66118a83c19242daa0938ce7efeff40ff727b652c6c3e5d9e8
description: "참고: 고객 관리형 암호화 키에서 외부 KMS(키 관리 서비스)로 전환하는 것은 영구적이며 실행 취소할 수 없습니다"
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 고객 관리형 암호화 키에서 외부 KMS로 마이그레이션

> [!WARNING]
> 
> **참고:** 고객 관리형 암호화 키에서 외부 KMS(키 관리 서비스)로 전환하는 것은 영구적이며 실행 취소할 수 없습니다.외부 KMS 사용에 대한 자세한 내용은 [키 관리에 외부 KMS 사용](https://help.tableau.com/current/online/ko-kr/to_external_kms.htm)을 참조하십시오.

고객 관리형 암호화 키(Salesforce의 KMS 사용)에서 외부 KMS로 마이그레이션하는 것은 간단하지만 영구적이며 실행 취소할 수 없습니다.변경 후에는 Salesforce의 KMS 대신 외부 KMS에서 키를 관리하게 됩니다.고객 관리형 암호화 키에서 외부 KMS로 마이그레이션하기 전에 외부 KMS에서 기본 키 기능을 수행하는 방법을 이해해야 합니다.

마이그레이션 후에는 외부 KMS에서 파생된 키가 새 추출을 씁니다.Salesforce KMS 키는 외부 KMS 기반 키를 사용하여 추출을 새로 고칠 때까지 해당 키로 쓴 추출을 계속 읽습니다.

고객 관리형 암호화 키 및 Salesforce KMS에 대한 자세한 내용은 [고객 관리형 암호화 키](https://help.tableau.com/current/online/ko-kr/to_customer_managed_encryption_keys.htm)를 참조하십시오.

고객 관리형 암호화 키에서 외부 KMS로 마이그레이션하려면:

1. Tableau Cloud 사이트에 로그인합니다.
2. 왼쪽 탐색 패널에서 설정을 선택합니다.
3. 보안 탭을 선택합니다.
4. 추출 암호화 섹션에서 선택을 Salesforce KMS 사용에서 외부 KMS 사용으로 변경합니다.
5. 경고를 읽은 다음 외부 KMS로 전환을 선택합니다.