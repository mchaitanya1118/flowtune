import { Node, Edge } from "@xyflow/react";
import { AWSNodeData } from "@/store/workflowStore";

export const generateTerraform = (nodes: Node<AWSNodeData>[], edges: Edge[]): string => {
  let tfCode = `terraform {\n  required_providers {\n    aws = {\n      source  = "hashicorp/aws"\n      version = "~> 5.0"\n    }\n  }\n}\n\n`;

  tfCode += `provider "aws" {\n  region = "us-east-1"\n}\n\n`;

  nodes.forEach((node) => {
    if (node.type !== "aws") return; // Only process AWS nodes

    const data = node.data;
    const resourceName = data.label.replace(/[^a-zA-Z0-9_-]/g, "_").toLowerCase();

    switch (data.service.toLowerCase()) {
      case "ec2":
        tfCode += `resource "aws_instance" "${resourceName}" {\n`;
        tfCode += `  ami           = "ami-0c55b159cbfafe1f0" # Amazon Linux 2 AMI\n`;
        tfCode += `  instance_type = "${data.instanceType || 't3.micro'}"\n\n`;
        tfCode += `  tags = {\n    Name = "${data.label}"\n  }\n`;
        tfCode += `}\n\n`;
        break;

      case "s3":
        tfCode += `resource "aws_s3_bucket" "${resourceName}" {\n`;
        tfCode += `  bucket = "${resourceName}-bucket-${Date.now()}"\n\n`;
        tfCode += `  tags = {\n    Name        = "${data.label}"\n    Environment = "Dev"\n  }\n`;
        tfCode += `}\n\n`;
        break;

      case "rds":
        tfCode += `resource "aws_db_instance" "${resourceName}" {\n`;
        tfCode += `  allocated_storage    = 20\n`;
        tfCode += `  engine               = "postgres"\n`;
        tfCode += `  engine_version       = "15.3"\n`;
        tfCode += `  instance_class       = "${data.instanceType || 'db.t3.micro'}"\n`;
        tfCode += `  db_name              = "mydb"\n`;
        tfCode += `  username             = "admin"\n`;
        tfCode += `  password             = "supersecretpassword"\n`;
        tfCode += `  skip_final_snapshot  = true\n`;
        tfCode += `  tags = {\n    Name = "${data.label}"\n  }\n`;
        tfCode += `}\n\n`;
        break;

      case "lambda":
        tfCode += `resource "aws_lambda_function" "${resourceName}" {\n`;
        tfCode += `  function_name = "${resourceName}"\n`;
        tfCode += `  role          = aws_iam_role.iam_for_lambda.arn\n`;
        tfCode += `  handler       = "index.test"\n`;
        tfCode += `  runtime       = "nodejs20.x"\n`;
        tfCode += `}\n\n`;
        break;

      case "vpc":
        tfCode += `resource "aws_vpc" "${resourceName}" {\n`;
        tfCode += `  cidr_block = "10.0.0.0/16"\n`;
        tfCode += `  tags = {\n    Name = "${data.label}"\n  }\n`;
        tfCode += `}\n\n`;
        break;

      default:
        tfCode += `# Unsupported or custom service: ${data.service}\n`;
        tfCode += `# Resource details for ${data.label}\n\n`;
    }
  });

  return tfCode;
};
