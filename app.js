class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="glass-card p-8 text-center">
            <h1 className="text-xl font-bold text-white mb-4">出了点小问题</h1>
            <button onClick={() => window.location.reload()} className="btn-primary">
              重新开始
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  try {
    const [page, setPage] = React.useState('landing');
    const [userData, setUserData] = React.useState({ name: '', birthday: '' });
    const [result, setResult] = React.useState(null);
    const [cityData, setCityData] = React.useState(null);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
      loadCitiesFromDatabase().then(data => {
        if (data && Object.values(data).some(arr => arr.length > 0)) {
          setCityData(data);
        }
        setLoading(false);
      });
    }, []);

    const handleStart = () => setPage('input');
    
    const handleSubmit = (data) => {
      setUserData(data);
      setPage('loading');
      setTimeout(() => {
        const cities = cityData || CITY_DATABASE;
        const cityResult = calculateDestinyCity(data.birthday, cities);
        setResult(cityResult);
        setPage('result');
      }, 3000);
    };

    const handleRestart = () => {
      setPage('landing');
      setUserData({ name: '', birthday: '' });
      setResult(null);
    };

    return (
      <div className="min-h-screen relative overflow-hidden" data-name="app" data-file="app.js">
        <ParticleBackground />
        {page === 'landing' && <LandingPage onStart={handleStart} />}
        {page === 'input' && <InputForm onSubmit={handleSubmit} />}
        {page === 'loading' && <LoadingScreen />}
        {page === 'result' && <ResultPage result={result} userName={userData.name} onRestart={handleRestart} />}
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><App /></ErrorBoundary>);