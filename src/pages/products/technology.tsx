import React from "react";

import Layout from "../../components/Layout";
import Seo from "../../components/Seo";

import { ProductQuery } from "../../types";
import { graphql, useStaticQuery } from "gatsby";
import { ProductPageLayout } from "../../components/products";

const TECH_QUERY = graphql`
  query TechQuery {
    products: allFile(
      filter: { relativePath: { glob: "products/tech/*.md" } }
    ) {
      nodes {
        childMarkdownRemark {
          frontmatter {
            name
            tagline
          }
          html
        }
      }
    }
  }
`;

const TechnologyProductPage: React.FC = () => {
  const query = useStaticQuery<ProductQuery>(TECH_QUERY);

  return (
    <Layout>
      <ProductPageLayout title="Technology" products={query.products.nodes} />
    </Layout>
  );
};

export const Head = () => <Seo title="Technology" path="/products/technology" />;

export default TechnologyProductPage;
