---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f1546ec37afe512a66bd011f2b0b9cd04f571eae21a3210f2ffcba7cb5e9fd6
title: AWS 기반 Tableau Server 문제 해결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/ts_aws_troubleshooting.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/ts_aws_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6375baaaaa2788e0d9c29e17147ac39b05819ebea64c07647716cebe8a02e50b
description: 공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# AWS 기반 Tableau Server 문제 해결

## 아카이브된 콘텐츠

공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다.

최신 Tableau Server 배포 콘텐츠는 Tableau Server 도움말의 [배포](https://help.tableau.com/current/server-linux/ko-kr/install.htm) 섹션을 참조하십시오.

액세스 권한이 있는 고객에게는 Tableau Cloud이 권장됩니다. 자세한 내용은 다음을 참조하십시오.

- [Tableau Cloud 수동 마이그레이션 가이드](https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm)
- [관리자를 위한 Tableau Cloud 평가판](https://help.tableau.com/current/server-linux/ko-kr/install.htm)
- [Tableau Cloud: 관리자로 시작하기](https://www.tableau.com/ko-kr/learn/get-started/online-admin)

## 소개

이 항목의 제안에 따라 AWS Cloud의 Amazon EC2 인스턴스에 설치한 Tableau Server에서 발생하는 일반적인 문제를 해결하십시오.

- **TSM CLI가 추가 노드에서 작동하지 않음**
    
    TSM CLI는 초기 노드의 이름 또는 IP 주소를 지정하는 `-s` 옵션을 포함하여 서버 클러스터의 모든 노드에서 tsm 명령을 실행할 수 있도록 설계되었습니다. AWS의 여러 노드에서 TSM 명령을 실행할 때 다음 증상이 발생할 수 있습니다.
    
    - `-s` 옵션을 사용하여 tsm 명령을 실행하면 다음 메시지가 표시될 수 있습니다.
        
        `Unable to verify the server's HTTPS certificate.`
        
        초기 노드가 아닌 노드의 명령줄에서 TSM 명령을 실행하려면 `-s` 스위치와 초기 노드의 비공개 IP 주소를 사용해야 합니다.
- **Tableau Server가 모든 CPU 코어를 사용하지 않음**
    
    Tableau Server 코어 기반 라이선스를 사용할 때 다음과 같은 증상이 하나 이상 발생할 수 있습니다.
    
    - Tableau Server 설치 시 설치 프로그램에 Tableau Server를 실행 중인 컴퓨터에서 표시되는 것보다 적은 수의 코어가 나타날 수 있습니다.
    - Tableau Server의 라이선스 페이지에서 사용 중인 라이선스 아래에 표시되는 코어 수가 예상보다 적게 표시됩니다.
    - `tsm licenses list`를 실행할 경우 Tableau Server가 보고하는 코어 수가 예상보다 적을 수 있습니다.
    
    자세한 내용은 [Tableau Server에서 일부 코어가 인식 안 됨](http://kb.tableau.com/articles/issue/not-all-cores-recognized-by-tableau-server?lang=ko-kr)을 참조하십시오.
- **I/O 지연 시간이 높음**
    
    디스크 드라이버 성능을 설정을 **Better Performance**(성능 향상)로 변경하면 문제가 해결될 수 있습니다.