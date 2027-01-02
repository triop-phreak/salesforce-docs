---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c1628b9b2c85e624db88a6ec57292f47f675683eea1e65abd336dc2ed55adcdd
title: 시작하기 전에 준비할 사항
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/ts_aws_prerequisites.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/ts_aws_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3610d5cb3d2617fadc9d2ca99fef149bd4ea9d05ab1003b838341da978e21d6d
description: 공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 시작하기 전에 준비할 사항

## 아카이브된 콘텐츠

공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다.

최신 Tableau Server 배포 콘텐츠는 Tableau Server 도움말의 [배포](https://help.tableau.com/current/server-linux/ko-kr/install.htm) 섹션을 참조하십시오.

액세스 권한이 있는 고객에게는 Tableau Cloud이 권장됩니다. 자세한 내용은 다음을 참조하십시오.

- [Tableau Cloud 수동 마이그레이션 가이드](https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm)
- [관리자를 위한 Tableau Cloud 평가판](https://help.tableau.com/current/server-linux/ko-kr/install.htm)
- [Tableau Cloud: 관리자로 시작하기](https://www.tableau.com/ko-kr/learn/get-started/online-admin)

## 소개

AWS 기반 Tableau Server를 배포하려면 먼저 다음을 준비해야 합니다.

- AWS 계정
- Amazon EC2 키 쌍
    
    자세한 내용은 AWS 웹 사이트에 있는 _Linux 인스턴스용 Amazon EC2 사용자 가이드_에서 [Amazon EC2 키 페어](https://docs.aws.amazon.com/ko_kr/AWSEC2/latest/UserGuide/ec2-key-pairs.html)를 참조하십시오.
- Tableau Server 라이선스
    
    - 독립 실행형 Tableau Server 배포의 경우 [영업 팀에 문의](https://www.tableau.com/ko-kr/about/contact#contact_sales)하여 제품 키를 확인해야 합니다.
    - 클러스터 기반 배포의 경우 사용자 기반 라이선스(권한이 부여된 모든 Tableau Server 사용자 포함), 코어 기반 라이선스(최소 16개 코어 사용) 또는 Tableau Server 구독 라이선스가 필요합니다. 제품 키를 구하려면 [영업 부서에 문의](https://www.tableau.com/ko-kr/about/contact#contact_sales)하십시오.
    
    Tableau Server의 라이선스 옵션에 대한 자세한 내용은 [라이선스 개요](https://help.tableau.com/current/server-linux/ko-kr/license_server_overview.htm)를 참조하십시오.
- (선택 사항) Amazon Route 53에 의해 관리되는 도메인
- (선택 사항) Tableau Server를 배포한 지역에 위치한 AWS Certificate Manager에 의해 관리되는 SSL 인증서
- Amazon EC2 인스턴스의 저장소(범용 SSD(gp2)가 권장됨)
- (선택 사항) ELB 또는 Amazon Route53을 사용하지 않는 경우 탄력적 IP 주소