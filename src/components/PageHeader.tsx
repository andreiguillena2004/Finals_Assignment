interface PageHeaderProps {
  title: string;
  description: string;
}

const PageHeader = ({ title, description }: PageHeaderProps) => {
  return (
    <div className="page-header animate-fade-in">
      <div className="container">
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default PageHeader;
