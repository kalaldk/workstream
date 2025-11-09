import { useState, useMemo, useEffect } from 'react';
import { useProjects, Project } from '@/hooks/useProjects';
import { useFilterPersistence } from '@/hooks/useFilterPersistence';
import { SearchBar } from '@/components/SearchBar';
import { ProjectList } from '@/components/ProjectList';
import { LayoutGrid, Plus, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

export default function ListPage() {
  const [isNavbarVisible, setIsNavbarVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const { filterProjects } = useProjects();
  
  const { 
    filters: { searchQuery, statusFilter },
    setSearchQuery,
    setStatusFilter
  } = useFilterPersistence({
    searchQuery: '',
    statusFilter: 'all'
  });

  const filteredProjects = useMemo(
    () => filterProjects(searchQuery, statusFilter),
    [searchQuery, statusFilter, filterProjects]
  );

  useEffect(() => {
    document.title = 'Project Dashboard - Manage Your Projects';
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY < 10) {
        setIsNavbarVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsNavbarVisible(false);
      } else if (currentScrollY < lastScrollY) {
        setIsNavbarVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <header
        className={cn(
          'border-b bg-card/80 backdrop-blur-xl sticky top-0 z-50 shadow-lg border-border/50',
          'transition-transform duration-300 ease-in-out',
          isNavbarVisible ? 'translate-y-0' : '-translate-y-full'
        )}
      >
        <div className="container mx-auto px-4 sm:px-6 py-4 md:py-5">
          <div className="flex items-start md:items-center justify-between gap-3 mb-4 md:mb-5">
            <div className="flex items-center gap-2 md:gap-3 flex-1 min-w-0">
              <div className="h-9 w-9 md:h-10 md:w-10 rounded-xl bg-gradient-to-br from-teal-500/20 to-indigo-500/20 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg shadow-md shrink-0">
                <LayoutGrid className="h-4 w-4 md:h-5 md:w-5 text-teal-600 dark:text-teal-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 md:gap-0 flex-nowrap">
                  <h1 className="text-xl md:text-2xl lg:text-3xl font-bold tracking-tight bg-gradient-to-r from-slate-900 via-teal-800 to-indigo-900 dark:from-slate-100 dark:via-teal-200 dark:to-indigo-200 bg-clip-text text-transparent whitespace-nowrap shrink-0">
                    Projects
                  </h1>
                  <Button 
                    className={cn(
                      'gap-1.5 md:hidden transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg',
                      'bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-600 hover:to-indigo-700 text-white h-8 px-3 text-xs shrink-0 whitespace-nowrap'
                    )}
                    size="sm"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>New</span>
                  </Button>
                </div>
                <p className="text-xs md:text-sm text-muted-foreground font-medium mt-0.5">
                  {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
                </p>
              </div>
            </div>
            
            <Button 
              className={cn(
                'gap-2 hidden md:flex transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg',
                'bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-600 hover:to-indigo-700 text-white shrink-0'
              )}
              size="lg"
            >
              <Plus className="h-4 w-4" />
              New Project
            </Button>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search projects..."
              />
            </div>
            <div className="w-full sm:w-[200px]">
              <Select 
                defaultValue={statusFilter} 
                value={statusFilter} 
                onValueChange={(value) => setStatusFilter(value as Project['status'] | 'all')}
              >
                <SelectTrigger className="w-full transition-all duration-300 hover:shadow-md shadow-sm bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
                  <Filter className="h-4 w-4 mr-2 text-teal-600 dark:text-teal-400" />
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="complete">Complete</SelectItem>
                  <SelectItem value="hold">On Hold</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 py-6 md:py-8">
        <ProjectList projects={filteredProjects} searchQuery={searchQuery} />
      </main>
    </div>
  );
}
