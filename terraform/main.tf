resource "aws_security_group" "trade_dashboard_sg" {
  name = "trade-dashboard-sg"

  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"

    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"

    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    from_port   = 8080
    to_port     = 8080
    protocol    = "tcp"

    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"

    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_instance" "trade_dashboard_server" {
  ami           = "ami-0c02fb55956c7d316"

  instance_type = "t3.micro"

  key_name = "trade-dashboard-key"

  vpc_security_group_ids = [
    aws_security_group.trade_dashboard_sg.id
  ]

  user_data = <<-EOF
  #!/bin/bash
  yum update -y
  yum install -y docker
  service docker start
  usermod -a -G docker ec2-user
  EOF

  tags = {
    Name = "trade-dashboard-server"
  }
}

output "server_public_ip" {
  value = aws_instance.trade_dashboard_server.public_ip
}