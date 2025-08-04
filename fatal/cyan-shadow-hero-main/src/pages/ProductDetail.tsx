
import { useParams } from "react-router-dom";
import Layout from "@/components/Layout";
import { ProductDetail } from "@/components/ProductDetail";

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();

  if (!id) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground">Product Not Found</h1>
            <p className="text-muted-foreground mt-2">The product you're looking for doesn't exist.</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-6 py-12">
        <ProductDetail productId={id} />
      </div>
    </Layout>
  );
};

export default ProductDetailPage;
