import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  ExternalLink, 
  MessageSquare, 
  Image as ImageIcon, 
  Video, 
  Code as CodeIcon, 
  Layers,
  Search,
  Heart,
  TrendingUp,
  RefreshCw,
  AlertCircle
} from 'lucide-react';
import { Tool } from '../types';

const API_BASE = `${process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}/tools`;

const categoryMap = {
  text: { label: 'Text', icon: <MessageSquare size={20} />, class: 'text-bg' },
  image: { label: 'Image', icon: <ImageIcon size={20} />, class: 'image-bg' },
  video: { label: 'Video', icon: <Video size={20} />, class: 'video-bg' },
  code: { label: 'Code', icon: <CodeIcon size={20} />, class: 'code-bg' },
  other: { label: 'Other', icon: <Layers size={20} />, class: 'other-bg' },
};

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [tools, setTools] = useState<Tool[]>([]);
  const [filteredTools, setFilteredTools] = useState<Tool[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'name' | 'popularity'>('name');

  useEffect(() => {
    document.title = "AI Directory - Best Artificial Intelligence Tools Directory";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', "Discover AI Directory, the best directory to find, compare and organize the best Artificial Intelligence tools (ChatGPT, Midjourney, etc.) for text, image, video and code.");
    }

    fetchTools();
    try {
      const savedFavs = localStorage.getItem('fav_tools');
      if (savedFavs) setFavorites(JSON.parse(savedFavs));
    } catch (e) {
      console.error('Error loading favorites:', e);
    }
  }, []);

  const fetchTools = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(API_BASE);
      setTools(Array.isArray(response.data) ? response.data : []);
      setLoading(false);
    } catch (error: any) {
      console.error('Error fetching tools:', error);
      setError("Unable to connect to the server.");
      setLoading(false);
    }
  };

  const toggleFavorite = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const newFavs = favorites.includes(id) 
      ? favorites.filter(f => f !== id) 
      : [...favorites, id];
    setFavorites(newFavs);
    localStorage.setItem('fav_tools', JSON.stringify(newFavs));
  };

  const getStats = (tool: Tool) => {
    if (!tool.clickStats || !Array.isArray(tool.clickStats)) return 0;
    return tool.clickStats.reduce((acc, curr) => acc + (curr.count || 0), 0);
  };

  useEffect(() => {
    let result = [...tools];
    
    if (activeCategory === 'favorites') {
      result = result.filter(tool => favorites.includes(tool._id!));
    } else if (activeCategory !== 'all') {
      result = result.filter(tool => tool.category === activeCategory);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(tool => 
        tool.name.toLowerCase().includes(query) ||
        tool.description.toLowerCase().includes(query)
      );
    }

    if (sortBy === 'popularity') {
      result.sort((a, b) => getStats(b) - getStats(a));
    } else {
      result.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    }

    setFilteredTools(result);
  }, [activeCategory, searchQuery, tools, favorites, sortBy]);

  return (
    <div className="home-page">
      <header className="hero-section">
        <h1>The Ultimate Artificial Intelligence Tools Directory</h1>
        <p className="hero-subtitle">
          Discover, compare and organize the best AI solutions to boost your productivity. 
          From text generation with ChatGPT to image creation via Midjourney, find the perfect tool for your needs.
        </p>
      </header>

      <section className="seo-intro" style={{ maxWidth: '800px', margin: '0 auto 2rem', textAlign: 'center', padding: '0 1rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-main)' }}>Find the right AI for your project</h2>
        <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
          Our directory lists the most powerful Artificial Intelligence tools on the market, categorized by: 
          <strong> Text, Image, Video, Code and Audio</strong>. Whether you are a developer, content creator or creative, 
          optimize your workflow with AI automation and generation.
        </p>
      </section>

      <div className="controls">
        <div className="search-bar">
          <Search size={20} />
          <input 
            type="text" 
            placeholder="Search for a tool..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-container">
          <button 
            className={`filter-btn ${activeCategory === 'all' ? 'active' : ''}`}
            onClick={() => setActiveCategory('all')}
          >
            All
          </button>
          <button 
            className={`filter-btn ${activeCategory === 'favorites' ? 'active' : ''}`}
            onClick={() => setActiveCategory('favorites')}
          >
            <Heart size={16} fill={activeCategory === 'favorites' ? 'currentColor' : 'none'} /> Favorites
          </button>
          {Object.entries(categoryMap).map(([key, value]) => (
            <button 
              key={key}
              className={`filter-btn ${activeCategory === key ? 'active' : ''}`}
              onClick={() => setActiveCategory(key)}
            >
              {value.label}
            </button>
          ))}
        </div>

        <div className="sort-container">
          <span className="sort-label">Sort by:</span>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)}>
            <option value="name">Name (A-Z)</option>
            <option value="popularity">Popularity (Clicks)</option>
          </select>
          <button className="refresh-btn" onClick={fetchTools} title="Refresh">
            <RefreshCw size={18} className={loading ? 'spinning' : ''} />
          </button>
        </div>
      </div>

      <main>
        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Initializing resources...</p>
          </div>
        ) : error ? (
          <div className="error-container">
            <AlertCircle size={48} color="#ef4444" />
            <p>{error}</p>
            <button className="retry-btn" onClick={fetchTools}>Retry</button>
          </div>
        ) : (
          <div className="tool-grid">
            {filteredTools.map((tool) => {
              const cat = categoryMap[tool.category as keyof typeof categoryMap] || categoryMap.other;
              const isFav = favorites.includes(tool._id!);
              return (
                <div key={tool._id} className="tool-card clickable" onClick={() => window.open(`/tool/${tool._id}`, '_blank')}>
                  <button 
                    className={`fav-toggle ${isFav ? 'active' : ''}`}
                    onClick={(e) => toggleFavorite(e, tool._id!)}
                  >
                    <Heart size={20} fill={isFav ? '#ef4444' : 'none'} />
                  </button>
                  <div className="card-header">
                    <div className={`category-icon ${cat.class}`}>
                      {cat.icon}
                    </div>
                    <h3>{tool.name}</h3>
                  </div>
                  <p>{tool.description}</p>
                  <div className="popularity-badge">
                    <TrendingUp size={12} /> {getStats(tool)} clicks
                  </div>
                  <div className="card-footer">
                    <span className={`badge ${cat.class}`}>{cat.label}</span>
                    <span className="view-details">Details <ExternalLink size={14} /></span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;
